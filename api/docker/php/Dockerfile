FROM php:8.3-fpm-alpine

RUN apk add --no-cache \
        git \
        unzip \
        icu-dev \
        libpq-dev \
        postgresql-dev \
        oniguruma-dev \
        libzip-dev \
        bash \
        linux-headers \
        autoconf \
        g++ \
        make \
    && docker-php-ext-install \
        intl \
        pdo \
        pdo_pgsql \
        opcache \
        zip \
    && pecl install redis xdebug \
    && docker-php-ext-enable redis xdebug \
    && apk del autoconf g++ make linux-headers

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

COPY docker/php/php.ini /usr/local/etc/php/conf.d/zz-prefact.ini
COPY docker/php/xdebug.ini /usr/local/etc/php/conf.d/zz-xdebug.ini

WORKDIR /var/www/api

CMD ["php-fpm", "-F"]
