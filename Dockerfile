# ---- Build stage: compile the site ----
FROM node:20-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Optional settings baked into the build (see README)
ARG VITE_CONTACT_ENDPOINT=""
ARG VITE_THEME_PICKER="false"
ENV VITE_CONTACT_ENDPOINT=$VITE_CONTACT_ENDPOINT \
    VITE_THEME_PICKER=$VITE_THEME_PICKER

RUN npm run build

# ---- Serve stage: tiny web server with the built files ----
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
