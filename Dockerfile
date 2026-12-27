# syntax=docker/dockerfile:1
#
# The marketing site: a static build served by nginx.
#
#   docker build --build-arg VITE_APP_URL=https://app.example.com -t smartfarm-site .
#
# Build-time settings (Vite bakes them into the files): VITE_APP_URL, where
# Sign in and Start free go; VITE_CONTACT_EMAIL and VITE_CONTACT_PHONE.

FROM node:22-alpine AS build
WORKDIR /site
ENV NPM_CONFIG_UPDATE_NOTIFIER=false NPM_CONFIG_FUND=false NPM_CONFIG_AUDIT=false
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG VITE_APP_URL
ARG VITE_CONTACT_EMAIL
ARG VITE_CONTACT_PHONE
RUN test -n "$VITE_APP_URL" || { echo "Set the VITE_APP_URL build argument: where the web app lives" >&2; exit 1; }
RUN npm run build

FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /site/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=15s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1
