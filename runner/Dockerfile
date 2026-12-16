# The runner service: a small Node HTTP server that starts one sandbox
# container (built from Dockerfile.box) per submission through the host's Docker.
FROM node:22-alpine
RUN apk add --no-cache docker-cli
WORKDIR /app
COPY server.mjs .
ENV PORT=2000
EXPOSE 2000
CMD ["node", "server.mjs"]
