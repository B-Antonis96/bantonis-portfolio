FROM nginx:alpine

COPY out/ /usr/share/nginx/html/
COPY run/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
