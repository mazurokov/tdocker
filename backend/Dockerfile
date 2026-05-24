# 1. install deps
FROM node:20 AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# 2. runtime
FROM node:20 AS runner
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NODE_ENV=production

CMD ["node", "src/server.js"]