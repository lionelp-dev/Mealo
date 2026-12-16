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

- PHP 8.2+
- Composer
- Node.js 24+
- pnpm 10
- SQLite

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

Générer le jeton qui authentifie les requêtes de Laravel auprès du service IA :

```bash
php artisan ai-services-key:generate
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

Appliquer les migrations :

```bash
php artisan migrate --seed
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

Choisissez le mode generate dans le fichier d'environnement du service IA :

```dotenv
# api/ai-services-adonis/.env
RECIPE_GENERATION_MODE=generate
```

- `generate` génère des recettes avec l'IA et nécessite une clé OpenRouter.
- `read` lit des recettes dans une bibliothèque préalablement alimentée, sans génération IA.

## Démarrage

### Avec Docker Compose et un PostgreSQL externe

Créer `.env.docker` à partir de `.env.docker.exemple` si nécessaire. Pour Laravel, définir `DB_CONNECTION=pgsql` et renseigner `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME` et `DB_PASSWORD` avec les paramètres PostgreSQL. Régler `DB_SSLMODE` selon le mode TLS de la base. Générer une clé `APP_KEY` avec `php artisan key:generate --show` si nécessaire. Si `.env.docker` est absent, `make up` utilise `.env`.

Pour une base hébergée sur Coolify, utiliser l'adresse PostgreSQL interne si Mealo partage le réseau de destination de la base. Activer la connexion au réseau prédéfini dans les paramètres Docker Compose de Coolify pour ce déploiement. Depuis un autre réseau, utiliser l'adresse et le port PostgreSQL accessibles depuis les conteneurs. Les données restent sur le serveur PostgreSQL. [Documentation PostgreSQL de Coolify](https://coolify.io/docs/databases/postgresql).

Créer aussi `api/ai-services-adonis/.env` à partir de `api/ai-services-adonis/.env.docker.exemple`. Renseigner une clé `APP_KEY` propre au service, `OPENROUTER_API_KEY` et les paramètres PostgreSQL d'un compte en lecture seule. Définir `DB_SSL=true` si la connexion Adonis utilise TLS, puis définir `PORT=3333` et `RECIPE_GENERATION_MODE=generate`. Définir `AI_SERVICE_TOKEN` dans `.env.docker` pour Laravel et Adonis. Laravel et son worker joignent Adonis sur `http://ai-services-adonis:3333` via le réseau privé.

```bash
make up
```

Le service `db-ready` attend que le PostgreSQL externe accepte les connexions. Ensuite, `migrate` applique les migrations avant le démarrage de l'application et du worker. Si `db-ready` passe à `unhealthy`, vérifier l'adresse et l'accès réseau à PostgreSQL. Si la migration échoue, consulter `docker compose logs migrate`. Après correction, relancer `make up`, qui exécute `docker compose up -d` avec le fichier d'environnement configuré.

Le worker Laravel traite les files `default`, `recipes-ai-generation` et `recipes-images-ai-generation`, dans cet ordre. Consulter ses logs et ceux d'Adonis avec `docker compose logs -f worker ai-services-adonis`. Le port Adonis n'est pas publié sur l'hôte. Régler `DB_QUEUE_RETRY_AFTER` à une valeur supérieure au délai du worker (300 secondes).

Ouvrir http://localhost:8000.

### Développement local

En dehors de Docker, adapter les variables de connexion de `.env` à la base utilisée pour le développement.

Lancer l'application en développement :

```bash
composer dev
```

## Documentation

La description de l'architecture backend et frontend, des tests et de l'intégration continue est disponible dans la [documentation technique](docs/documentation-technique.md).
