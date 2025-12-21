#!/bin/bash

# Wait for database to be ready
until nc -z -v -w30 db-dashboard 5432
do
  echo "Waiting for database connection..."
  sleep 5
done

# Generate key if not set
if [ -z "$APP_KEY" ]; then
  php artisan key:generate
fi

# Run migrations
php artisan migrate --force

# Start PHP-FPM
php-fpm
