# Configuration

## Environment variables

The client's variables are defined in `Client/env.d.ts`. Only `VITE_MOUNT_PATH` is required;
everything else has a default, and the page works without it.

| Variable | Purpose |
|---|---|
| `VITE_MOUNT_PATH` | mount path of the plugin (standalone routing and OIDC redirect) |
| `VITE_GUIDELINE_API_URL`, `VITE_ONTOLOGY_API_URL` | step 1 |
| `VITE_USECASE_API_URL` | step 2 and the use case cards |
| `VITE_ACCESS_API_URL` | step 3, and whether the user is an admin of the access rights |
| `VITE_INSTANCE_API_URL` | what the graph of a use case holds, and which use cases the Instances app opens |
| `VITE_PLATFORMCONFIG_ROUTE`, `VITE_ACCESS_ROUTE`, `VITE_INSTANCE_ROUTE` | routes the steps and cards link to; defaults `/platform-config`, `/access`, `/instance` |
| `VITE_ENABLE_DEMO_DATA` | `true` shows the demo data hint; anything else hides it |
| `VITE_KEYCLOAK_AUTHORITY`, `VITE_KEYCLOAK_CLIENT_ID` | standalone only |

In the package they come from `_docker/.env.schema.yaml`: the service hostnames
(`GUIDELINE_SERVER_HOSTNAME`, `ONTOLOGY_SERVER_HOSTNAME`, `USECASE_SERVER_HOSTNAME`,
`ACCESS_SERVER_HOSTNAME`, `INSTANCE_SERVER_HOSTNAME`), the routes (`MOUNT_ROUTE`,
`PLATFORMCONFIG_ROUTE`, `ACCESS_ROUTE`, `INSTANCE_ROUTE`), `ENABLE_DEMO_DATA` and
`IMAGE_BASE_PATH`.

The production build compiles every `VITE_` value to a `VITE_X_PLACEHOLDER` string, which
`Client/_docker/docker-entrypoint.sh` replaces at container start for the variables that are set.

## Labels

The label `app.client.audiences: core-access,core-guideline,core-instance,core-ontology,core-use-case`
makes the PluginHost's token for `core-homepage` name the servers it reads. The client id must keep
`homepage`, see [In the PluginHost](01-architecture.md#in-the-pluginhost).
