# Stage 1

FROM node:14-alpine3.17 AS builder

WORKDIR /IPSHWeb

COPY . .

RUN npm install

RUN npm run build


# Stage 2

FROM nginx:1.24-alpine
RUN apk update && apk upgrade
RUN apk add curl libcurl
RUN apk add libwebp nghttp2 nghttp2-libs openssl ncurses-libs busybox



COPY --from=builder /IPSHWeb/dist/ /usr/share/nginx/html

# When the container starts, replace the env.js with values from environment variables
CMD ["/bin/sh",  "-c",  "envsubst < /usr/share/nginx/html/IPSH/assets/resources/environemnt/env.template.js > /usr/share/nginx/html/IPSH/assets/resources/environemnt/env.js && exec nginx -g 'daemon off;'"]
