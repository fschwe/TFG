#Establecemos es la imagen de docker que se va a utilizar
FROM php:8.1-apache
# Install required dependency
RUN apt-get update && apt-get install -y \
    zip \
    libxml2-dev \
    libzip-dev 

# Configure and install gd extension
RUN apt-get update && apt-get install -y \
    libfreetype6-dev \
    libjpeg62-turbo-dev \
    libpng-dev \
  && docker-php-ext-configure gd --with-freetype --with-jpeg \
  && docker-php-ext-install -j$(nproc) gd

  RUN apt-get update && apt-get install -y \
    build-essential \
    libonig-dev \
    locales \
    jpegoptim optipng pngquant gifsicle \
    vim \
    git \
    curl

# Instalamos extensiones de PHP
RUN docker-php-ext-install pdo_mysql zip exif pcntl

COPY entrypoint.sh ./

# Start and enable SSH
RUN apt-get update \
    && apt-get install -y --no-install-recommends dialog \
    && apt-get install -y --no-install-recommends openssh-server \
    && echo "root:Docker!" | chpasswd \
    && chmod u+x ./entrypoint.sh

COPY sshd_config /etc/ssh/

RUN useradd -rm -d /home/sshuser -s /bin/bash -g root -G sudo -u 1000 sshuser
# Set the SSH user's password (replace "password" with your desired password)
RUN echo "root:Docker!" | chpasswd
RUN ssh-keygen -A

RUN mkdir -p /var/run/sshd

# Install zip and zml
RUN docker-php-ext-install zip xml

ENV APACHE_DOCUMENT_ROOT=/var/www/html/public

RUN sed -ri -e 's!/var/www/html!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/sites-available/*.conf
RUN sed -ri -e 's!/var/www/html!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/apache2.conf /etc/apache2/conf-available/*.conf

RUN a2enmod rewrite

EXPOSE 80 2222

#Establecemos el directorio de trabajo y copiamos los archivos de la carpeta src a la carpeta /var/www/html
COPY src/ /var/www/html/
#Reestablecemos los permisos de la carpeta /var/www/html
RUN chmod -R 777 /var/www/html

#RUN echo '* * * * * php /var/www/html/artisan schedule:run' | crontab -u www-data -
#RUN rm -rf /var/spool/cron/crontabs/root

COPY ./entrypoint.sh entrypoint.sh
RUN chmod +x ./entrypoint.sh

RUN chmod -R 777 /var/www/html

ENTRYPOINT [ "./entrypoint.sh" ]
#CMD ["/usr/sbin/apache2ctl", "-D", "FOREGROUND"]