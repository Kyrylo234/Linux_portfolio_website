FROM node:24-slim AS builder
WORKDIR /app
COPY package*.json ./
RUN mkdir -p public
RUN npm ci
COPY . .
RUN npm run build

FROM node:24-slim
WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 PORT=80 SCORES_DB_PATH=/data/highscores.db
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/build ./build
COPY server/index.cjs ./server/index.cjs
EXPOSE 80
CMD ["node", "server/index.cjs"]
