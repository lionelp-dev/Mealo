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

---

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

Générer le jeton qui authentifie les requêtes de Laravel auprès du service IA :

```bash
php artisan ai-services-key:generate
```

Renseigner les mots de passe utilisés par les utilisateurs créés par les seeders :

```dotenv
ADMIN_PASSWORD=...
USERS_DEV_PASSWORD=...
USERS_TEST_PASSWORD=...
```

---

Créer la base de données SQLite :

```bash
touch database/database.sqlite
```

Appliquer les migrations :

```bash
php artisan migrate --seed
```

---

Par défaut, la découverte de recettes utilise un catalogue local (`read`) afin de permettre à chacun de tester l’application sans clé API OpenRouter.

```dotenv
# .env (à la racine du projet)
RECIPE_DISCOVERY_SOURCE=read
```

Si vous disposez d’une clé API [OpenRouter](https://openrouter.ai/), vous pouvez activer la génération de recettes par IA (`generate`) en modifiant les deux fichiers suivants.

```dotenv
# .env (à la racine du projet)
RECIPE_DISCOVERY_SOURCE=generate
OPENROUTER_API_KEY=...
```

```dotenv
# api/ai-services-adonis/.env
OPENROUTER_API_KEY=...
```

## Démarrage

Lancer l'application en développement :

```bash
composer dev
```

## Documentation

La description de l'architecture backend et frontend, des tests et de l'intégration continue est disponible dans la [documentation technique](docs/documentation-technique.md).
