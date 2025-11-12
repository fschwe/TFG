# Usar Node.js 20 con pnpm habilitado
FROM node:20-slim

# Habilitar pnpm usando corepack
RUN corepack enable

# Establecer directorio de trabajo (cambiar a /app para coincidir con el volumen)
WORKDIR /app

# Copiar archivos de configuración de paquetes
COPY package.json pnpm-lock.yaml ./

# Instalar dependencias usando pnpm con frozen-lockfile para builds reproducibles
RUN pnpm install --frozen-lockfile

# Copiar el resto del código fuente
COPY . .

# Exponer el puerto de Vite
EXPOSE 5173

# Comando por defecto para desarrollo con host 0.0.0.0 para acceso desde fuera del contenedor
CMD ["pnpm", "dev", "--host", "0.0.0.0"]
