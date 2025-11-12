# Sistema de Seguimiento de Precios de Competidores para la Toma de Decisiones Estratégicas y Optimización de Márgenes de Venta

## Información General

El presente trabajo abordó la problemática de la gestión ineficiente de precios de competidores en la empresa Deheza, caracterizada por un proceso de relevamiento manual, disperso y asincrónico que dificulta la toma de decisiones estratégicas. Para solucionar esta deficiencia, se diseñó y desarrolló un prototipo tecnológico funcional consistente en una aplicación web centralizada. El sistema permite a los empleados de las sucursales registrar los precios de la competencia de manera estandarizada y en tiempo real a través de una interfaz intuitiva. La arquitectura del sistema se basó en un backend robusto y un frontend dinámico, comunicados a través de una API RESTful, con una base de datos para la persistencia de la información.

## Video Demostrativo

[![Video Demostrativo](https://img.youtube.com/vi/DYokxsOuNXU/0.jpg)](https://youtu.be/DYokxsOuNXU)

## Tecnologías Utilizadas

### Backend
- **Framework**: Laravel 8.x (PHP)
- **Base de Datos**: MySQL 8.0.1
- **Servidor Web**: Nginx
- **Autenticación**: Laravel Passport

### Frontend
- **Framework**: React con Vite
- **Gestor de Paquetes**: pnpm
- **Desarrollo**: Hot reload habilitado

### Infraestructura
- **Containerización**: Docker & Docker Compose
- **Servicios**: Nginx, PHP-FPM, MySQL, Node.js

## Instalación y Configuración

### Prerrequisitos
- Docker y Docker Compose instalados
- Git

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/fschwe/TFG.git
   cd TFG-Relevamientos
   ```

2. **Levantar los servicios con Docker**
   ```bash
   docker compose up -d
   ```

3. **Crear la base de datos**
   ```bash
   docker-compose exec mysql mysql -u root -proot -e "CREATE DATABASE IF NOT EXISTS relevamientos_db;"
   ```

4. **Ejecutar migraciones y seeders**
   ```bash
   docker-compose run --rm artisan migrate:fresh --seed && docker-compose run --rm artisan passport:install --no-interaction
   ```

## Acceso a la Aplicación

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost
- **Base de Datos**: localhost:3306

## Estructura del Proyecto

```
TFG-Relevamientos/
├── docker-compose.yaml          # Configuración de contenedores
├── nginx/                       # Configuración del servidor web
├── apache/                      # Configuración alternativa de Apache
├── mysql/                       # Scripts y configuración de base de datos
├── dockerfiles/                 # Archivos Dockerfile personalizados
├── front/                       # Aplicación React (Frontend)
│   ├── src/
│   ├── package.json
│   └── vite.config.js
└── relevamientosAPI/           # API Laravel (Backend)
    └── src/
        ├── app/
        ├── database/
        ├── routes/
        └── config/
```

## Funcionalidades Principales

- **Registro de Precios**: Interfaz para que los empleados registren precios de la competencia
- **Gestión de Competidores**: Administración de empresas competidoras
- **Análisis de Datos**: Visualización y comparación de precios
- **Autenticación de Usuarios**: Sistema de login seguro
- **API RESTful**: Comunicación eficiente entre frontend y backend

## Desarrollo

### Comandos Útiles

- **Logs de contenedores**: `docker-compose logs [servicio]`
- **Acceso a contenedor**: `docker-compose exec [servicio] bash`
- **Reiniciar servicios**: `docker-compose restart [servicio]`
- **Detener servicios**: `docker-compose down`

### Puertos de Desarrollo

| Servicio  | Puerto |
|-----------|--------|
| Frontend  | 5173   |
| Backend   | 80     |
| MySQL     | 3306   |

