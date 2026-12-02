# API de découverte de recettes

Le mode choisit comment obtenir les recettes. La base correspondante est sélectionnée automatiquement :

| Usage            | Base utilisée          | Fonctionnement                                                           | Clé IA      | `owner_id`  |
| ---------------- | ---------------------- | ------------------------------------------------------------------------ | ----------- | ----------- |
| API `generate`   | Application cliente    | Génère avec l’IA et vérifie les noms parmi les recettes de l’utilisateur | Requise     | Obligatoire |
| API `read`       | Bibliothèque technique | Retourne des recettes existantes, sans génération IA                     | Non requise | Non requis  |
| Commande de seed | Bibliothèque technique | Génère, déduplique et enregistre les recettes                            | Requise     | Aucun       |

L’API n’enregistre jamais les recettes générées. Seule la commande de seed remplit la bibliothèque. Il n’existe pas de mode API de génération sur la bibliothèque, ni de variable `RECIPE_DATABASE`.

## Installation

Prérequis : Node.js 24.20 ou supérieur et pnpm 10.28.1 pour installer les dépendances.

```bash
pnpm install
cp .env.example .env
node ace generate:key
```

Le fichier d’exemple sélectionne `read`. Pour servir des recettes, il faut d’abord remplir la bibliothèque avec le seed ou disposer d’une bibliothèque existante.

## Mode generate : générer pour votre application

```dotenv
RECIPE_DISCOVERY_MODE=generate
OPENROUTER_API_KEY=...
# En développement : chemin vers la base existante de votre application
SQLITE_DB=../Mealo/database/database.sqlite
```

Chaque demande doit fournir un `owner_id` strictement positif. L’IA génère les recettes et leurs images ; les noms sont vérifiés dans la base de l’application, uniquement parmi les recettes appartenant à cet utilisateur.

La connexion s’appelle `application`. Elle utilise SQLite en développement, PostgreSQL en production et en test. La base doit contenir une table `recipes` avec les colonnes `name` et `user_id`. Mealo est compatible avec ce schéma ; une autre application peut également l’utiliser.

Hors développement, configurez les variables suivantes avec un compte PostgreSQL en lecture seule :

```dotenv
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=laravel
DB_USERNAME=mealo_recipe_reader
DB_PASSWORD=...
DB_SSL=true
DB_SSL_REJECT_UNAUTHORIZED=true
```

`DB_HOST`, `DB_DATABASE`, `DB_USERNAME` et `DB_PASSWORD` sont obligatoires pour ce mode hors développement. Le port vaut `5432` par défaut. SSL est facultatif et la vérification des certificats est activée par défaut lorsqu’il est utilisé.

## Mode read : consulter la bibliothèque

```dotenv
RECIPE_DISCOVERY_MODE=read
RECIPE_BOOK_SQLITE_DB=tmp/recipe_book.sqlite
```

La connexion `recipe_book` utilise une base SQLite technique séparée de celle de l’application cliente. Elle ne contient pas de propriétaire ni d’utilisateur technique : toutes ses recettes sont partagées.

Ce mode retourne un lot de recettes aléatoires avec leurs images. Il ne nécessite ni clé IA ni connexion à la base de l’application. Les images stockées sous forme d’URL peuvent nécessiter un téléchargement ; les images enregistrées par le seed sont intégrées dans la base.

Le choix du mode nécessite un redémarrage du serveur. Aucun basculement automatique entre lecture et génération n’a lieu.

## Seed : remplir la bibliothèque technique

Configurer `RECIPE_BOOK_SQLITE_DB` et `OPENROUTER_API_KEY`, puis lancer :

```bash
node ace recipes:seed-book
```

La commande sélectionne elle-même la connexion `recipe_book`, quel que soit le mode API configuré. Elle n’exige pas les paramètres de connexion à l’application cliente et n’utilise aucun `owner_id`.

Elle reconstruit entièrement la bibliothèque : suppression du fichier courant, migrations, initialisation des catégories et moments de repas, puis génération de cinq lots. Chaque lot est enregistré avant le suivant ; les noms sont dédupliqués globalement contre les recettes déjà présentes et au sein du lot courant. En cas d’échec, la bibliothèque peut être incomplète et devra être régénérée.

La base technique doit être distincte de celle de l’application. Arrêtez les processus qui la consultent avant sa reconstruction et redémarrez-les après le seed.

L’ancienne commande `node ace recipes:catalog-seed` reste disponible comme alias.

## Schéma de la bibliothèque en développement

Le schéma initial de la bibliothèque ne contient pas de colonne `user_id`. Toutes les recettes y sont partagées et la déduplication y est globale. Une base déjà créée conserve son ancien schéma jusqu’à sa reconstruction par la commande de seed, qui remplace le fichier et recrée le schéma courant.

Ne lancez pas de migrations sur la connexion `application` : son `user_id` reste nécessaire à la déduplication par utilisateur.

Les variables sont désormais nommées selon leur rôle : `SQLITE_DB` pour la base SQLite de l’application, `RECIPE_BOOK_SQLITE_DB` pour la bibliothèque technique et `DB_*` pour PostgreSQL. Renommer une variable ne déplace pas sa base : recopiez les anciennes valeurs dans les nouvelles clés. L’ancien mode `mealo` devient `generate` et `catalog` devient `read`.

## Configuration commune

| Variable                      | Rôle                                                                        |
| ----------------------------- | --------------------------------------------------------------------------- |
| `APP_KEY`                     | Clé cryptographique AdonisJS, créée par `node ace generate:key`             |
| `SERVICE_TOKEN`               | Jeton d’accès aux routes `/internal/*`                                      |
| `RECIPE_DISCOVERY_MODE`       | `generate` ou `read`                                                        |
| `SQLITE_DB`                   | Chemin de la base de l’application en développement, requis pour `generate` |
| `RECIPE_BOOK_SQLITE_DB`       | Chemin de la base technique, requis pour `read` et le seed                  |
| `OPENROUTER_API_KEY`          | Clé du fournisseur IA actuel, requise pour `generate` et le seed            |
| `RECIPE_DISCOVERY_BATCH_SIZE` | Nombre de recettes demandé par lot                                          |

Les chemins SQLite sont relatifs à la racine de l’application, ou absolus. Le serveur valide les prérequis de son mode au démarrage ; la commande de seed valide ses propres prérequis.

## API

Toutes les routes internes exigent `Authorization: Bearer <SERVICE_TOKEN>`.

### POST /internal/recipes/discover

Exemple en mode `generate` :

```bash
curl -X POST http://127.0.0.1:3333/internal/recipes/discover \
  -H 'Authorization: Bearer change-me' \
  -H 'Content-Type: application/json' \
  -d '{"owner_id":42,"prompt":"Je cherche un repas léger et savoureux."}'
```

En mode `read`, envoyer seulement `prompt`. Il reste obligatoire pour conserver le contrat HTTP, mais la lecture est aléatoire : ni `prompt` ni `selected_meal_times` ne filtrent actuellement la bibliothèque.

Une génération API n’étant pas enregistrée, elle peut être proposée à nouveau si l’application cliente n’a pas sauvegardé la recette. La déduplication compare les noms normalisés, pas la similarité des ingrédients ou des préparations.

Pour générer un jeton de service :

```bash
openssl rand -hex 32
```

Copier sa valeur dans `SERVICE_TOKEN` sans la versionner.
