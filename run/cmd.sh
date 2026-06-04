npm run --prefix . build 
podman build -t portfolio-static-test .
podman run --rm -p 8080:80 portfolio-static-test