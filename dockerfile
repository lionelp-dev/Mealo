# syntax=docker/dockerfile:1

FROM dunglas/frankenphp:1.14.1-php8.4-alpine

RUN install-php-extensions gd pdo_pgsql zip intl
COPY --from=composer:2 /usr/bin/composer /usr/local/bin/composer
RUN apk add --no-cache nodejs npm \
    && npm install --global pnpm@10.28.1

COPY . /app/
COPY Caddyfile /etc/frankenphp/Caddyfile
COPY docker/php.ini /usr/local/etc/php/conf.d/mealo.ini

RUN composer install --no-dev --no-interaction --prefer-dist --optimize-autoloader \
    && pnpm --filter . install --frozen-lockfile \
    && CI=true pnpm run build
