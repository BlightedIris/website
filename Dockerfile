
FROM oven/bun:1

WORKDIR /app

# Copy dependency manifests first
COPY package.json bun.lock ./

# Install production dependencies
RUN bun install --frozen-lockfile --production

# Copy the application
COPY . .

# Application configuration
ENV NODE_ENV=production
ENV ROOT_DIR=/app

# Document the application port
EXPOSE 3000

# Run the application
CMD ["bun", "run", "index.tsx"]

