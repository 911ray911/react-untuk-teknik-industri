# ============================================================================
# Dockerfile — Multi-stage build untuk React + Nginx
# Bab 07: Deployment — React untuk Teknik Industri
# ============================================================================
#
# Tahapan:
#   1. build-stage  → Build aplikasi React dengan Node.js
#   2. production    → Serve static files dengan Nginx (alpine — image kecil)
#
# Build:  docker build -t bab07-deployment .
# Run:    docker run -p 8080:80 bab07-deployment
# ============================================================================

# ---- Stage 1: Build ----
FROM node:20-alpine AS build-stage

WORKDIR /app

# Copy dependency files terlebih dahulu (layer caching)
COPY package*.json ./
RUN npm ci --only=production

# Copy seluruh source code
COPY . .

# Build aplikasi React (output di /app/dist)
RUN npm run build

# ---- Stage 2: Production Nginx ----
FROM nginx:1.27-alpine AS production

# Copy custom nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy hasil build dari stage sebelumnya
COPY --from=build-stage /app/dist /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:80/ || exit 1

# Jalankan Nginx
CMD ["nginx", "-g", "daemon off;"]
