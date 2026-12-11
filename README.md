# Mealo Planner

Une application web développée avec Laravel, Inertia.js et React (TypeScript), dédiée à l’organisation des repas au quotidien.
Elle repose sur quatre fonctionnalités principales :

- La gestion et la découverte de recettes, notamment grâce à de l’IA générative.
- La planification manuelle ou algorythmique des repas.
- La génération de listes de courses à partir des repas planifiés.
- L’organisation de ces fonctionnalités au sein d’espaces personnels ou partagés.
<br/>

![Interface de Mealo Planner](./docs/images/mealo-presentation.gif)

## Prérequis

- PHP 8.2+ ;
- Composer ;
- Node.js 24+ ;
- pnpm 10 ;
- SQLite.

## Installation

Installer les dépendances backend :

```bash
composer install
```

Installer les dépendances frontend et du service IA :

```bash
pnpm install
```

Créer les fichiers d'environnement locaux sans remplacer les fichiers existants :

```bash
cp -n .env.exemple .env
cp -n api/ai-services-adonis/.env.exemple api/ai-services-adonis/.env
```

Générer la clé applicative Laravel :

```bash
php artisan key:generate
```

Générer la clé applicative du service IA :

```bash
(cd api/ai-services-adonis && node ace generate:key)
```

Générer un jeton, copier la veur affichée et metter la dans chacun de ces deux fichiers :

```bash
openssl rand -hex 32
```

```dotenv
# .env (à la racine du projet)
AI_SERVICE_TOKEN=
```

```dotenv
# api/ai-services-adonis/.env
SERVICE_TOKEN=
```

Créer la base de données SQLite :

```bash
touch database/database.sqlite
```

Renseigner les mots de passe utilisés par les utilisateurs créés par les seeders :

```dotenv
ADMIN_PASSWORD=...
USERS_DEV_PASSWORD=...
USERS_TEST_PASSWORD=...
```

La clé OpenRouter est facultative pour installer et tester la découverte de recettes : le service IA est configuré par défaut en mode `read`, qui utilise une bibliothèque de recettes existantes. Pour générer du contenu avec l'IA, renseigner une vraie clé OpenRouter dans les deux fichiers :

```dotenv
# .env (à la racine du projet)
OPENROUTER_API_KEY=...
```

```dotenv
# api/ai-services-adonis/.env
OPENROUTER_API_KEY=...
```

Choisir le mode de découverte des recettes dans le fichier du service IA :

```dotenv
# api/ai-services-adonis/.env
RECIPE_GENERATION_MODE=read
```

- `read` lit des recettes dans une bibliothèque préalablement alimentée, sans génération IA.
- `generate` génère des recettes avec l'IA et nécessite une clé OpenRouter.

Pour changer de mode, remplacer `read` par `generate` (ou inversement), puis redémarrer le service IA. Voir son [README](api/ai-services-adonis/README.md) pour la configuration et la création de la bibliothèque de recettes.

Appliquer les migrations :

```bash
php artisan migrate --seed
```

## Démarrage

Lancer l'application en développement :

```bash
composer dev
```

## Documentation

La description de l'architecture backend et frontend, des tests et de l'intégration continue est disponible dans la [documentation technique](docs/documentation-technique.md).
