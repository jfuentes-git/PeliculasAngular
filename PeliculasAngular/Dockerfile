# Etapa de compilación Angular
FROM node:22-alpine AS build

WORKDIR /app

# Copiamos archivos de dependencias
COPY package*.json ./

# Instalamos dependencias
RUN npm install

# Copiamos el código fuente
COPY . .

# Compilamos la aplicación Angular
RUN npm run build -- --configuration production

# Etapa de ejecución con Nginx
FROM nginx:alpine

# Copiamos la aplicación compilada a Nginx
COPY --from=build /app/dist/angular-peliculas/browser /usr/share/nginx/html

# Copiamos configuración personalizada de nginx si existe
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
