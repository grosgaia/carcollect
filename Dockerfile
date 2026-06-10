FROM node:22-alpine

# Set working directory
WORKDIR /app

# Install dependencies needed for some node modules
RUN apk add --no-cache bash

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy project files
COPY . .

# Expose Metro bundler port
EXPOSE 8081

# Start the Expo web server
CMD ["npm", "run", "web"]
