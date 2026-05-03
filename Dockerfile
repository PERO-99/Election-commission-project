# Stage 1: Build the React frontend
FROM node:20-alpine AS build-frontend
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# Stage 2: Setup the Express backend and serve the frontend
FROM node:20-alpine
WORKDIR /app/backend
COPY backend/package*.json ./
RUN npm install --production
COPY backend/ ./

# Copy built frontend from Stage 1 into a structure the backend expects
# The backend expects it at ../frontend/dist
WORKDIR /app/frontend/dist
COPY --from=build-frontend /app/frontend/dist ./

WORKDIR /app/backend

# Expose port (Cloud Run defaults to 8080)
EXPOSE 8080

# Start the server
CMD ["npm", "start"]
