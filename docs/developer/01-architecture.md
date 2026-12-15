# Architecture

The Homepage is a React micro-frontend (`Client/`, exposed as `./App`) without a server and without
data of its own. It reads the state of the platform from the other services with the user's token
and shows it; the calls are listed in [Interfaces](02-interfaces.md).

## In the PluginHost

The PluginHost renders the plugin whose id contains `homepage` at `/` instead of its built-in start
page. The plugin id is `<app.client>/<module>`, here `core-homepage/App`, so the client id must keep
`homepage`; with another id the plugin appears as an ordinary app and the PluginHost keeps its own
start page. The Homepage gets the same plugin props as every app; it uses `showSnackbar` and falls
back to its own snackbar standalone. The label `app.client.audiences` names the servers it reads,
see [Configuration](04-configuration.md#labels).

## How the status is derived

`src/hooks/usePlatformReadiness.ts` sends one request per service with React Query (15 s stale time)
and maps each step onto `done`, `open`, `unknown`, `unreachable` or `checking`.

- **Nothing about the setup is stored.** The page recomputes on every mount, so a deleted guideline
  reopens step 1. Only the confirmation of the *Setup complete* dialog is kept in the browser
  (`useSetupAcknowledged`), and it is dropped again when a step is found open.
- **Not reachable is never empty.** A failed request is `unreachable` with its reason (network,
  401/403, HTTP status, malformed body), so the page also serves as a diagnostic view.
- **Missing configuration degrades.** An unset service URL makes its step `unknown`; the step still
  shows its link and explanation. A `VITE_*_PLACEHOLDER` left by the image's entrypoint counts as not
  set (`src/config/env.ts`).
- **Graph contents** are read per use case, for up to five use cases (`MAX_USE_CASES_PROBED`), so the
  page sends a fixed number of requests. They are not a setup step.
- **Who sees what**: a user who is not an admin of the access rights gets the start page and never
  the checklist. An admin gets the checklist until all steps are done and the dialog is confirmed.
