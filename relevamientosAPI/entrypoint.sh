#!/bin/sh
set -e
chmod -R 777 /home
chmod -R 777 /var/www/html
service ssh start
exec apache2-foreground