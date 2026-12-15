# Development

## Run locally

Requirements: Node.js, Docker for the image, the .NET SDK only for the NUKE build.

```bash
cd _docker
cp .env.example .env
docker compose up -d --build         # the client on http://localhost:3136
```

```bash
cd Client
npm ci
npm run dev                          # standalone on http://localhost:3136, settings in Client/.env
npm run build && npm run lint && npm test
```

## The standalone client

`npm run dev` serves `StandaloneApp` on port 3136, which logs in itself and mounts the page at `/`
and at `/${VITE_MOUNT_PATH}`. Copy `Client/.env.example` to `Client/.env`; it points at the local
services and uses a public client of its own (`VITE_KEYCLOAK_CLIENT_ID`), created once in Keycloak,
see [own Keycloak client](https://github.com/gaeco-ekkodale/gaeco/blob/main/docs/developer/keycloak/own-keycloak-client.md).
Comment out a service URL to see how its step degrades. The variables are listed in
[Configuration](04-configuration.md).

## Tests

```bash
cd Client && npm test      # node --test over src/**/*.test.ts
```
