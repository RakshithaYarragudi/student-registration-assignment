FROM php:8.3-apache

# Render provides PORT (defaults to 10000). Configure Apache to listen on it.
ENV PORT=10000

RUN sed -i 's/^Listen 80$/Listen ${PORT}/' /etc/apache2/ports.conf \
    && sed -i 's/<VirtualHost \*:80>/<VirtualHost *:${PORT}>/' /etc/apache2/sites-available/000-default.conf \
    && sed -i 's/${APACHE_RUN_DIR}/${APACHE_RUN_DIR}/g' /etc/apache2/apache2.conf

WORKDIR /var/www/html
COPY . /var/www/html/

RUN chown -R www-data:www-data /var/www/html \
    && a2enmod rewrite

EXPOSE 10000
CMD ["apache2-foreground"]
