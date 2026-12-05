# ---- Stage 1: build the site with Node ----
FROM node:22-alpine AS build
WORKDIR /app

# Install dependencies first (cached as long as package files don't change)
COPY package.json package-lock.json ./
RUN npm ci

# Copy the rest of the project and build the static site into /app/dist
COPY . .
RUN npm run build

# ---- Stage 2: serve the built files with Caddy ----
FROM caddy:2-alpine
COPY --from=build /app/dist /srv
EXPOSE 80
CMD ["caddy", "file-server", "--root", "/srv", "--listen", ":80"]
