FROM docker.io/library/node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
ARG MAIL_ADDRESS
ARG GOOGLE_ANALYTICS_ID
RUN npm run build

FROM docker.io/library/caddy:2-alpine
RUN adduser -S -H appuser
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv
USER appuser
EXPOSE 3000
