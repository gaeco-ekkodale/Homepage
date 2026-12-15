# Homepage: developer documentation

The Homepage (`core-homepage`) is the start page the PluginHost shows at `/`: a React micro-frontend
without a server and without data of its own. It reads the state of the platform from the other
services with the user's token and shows it as a setup checklist or as the user's use cases.

- [Architecture](01-architecture.md): the client in the PluginHost, how the status is derived
- [Interfaces](02-interfaces.md): the calls it sends to the other services
- [Data model](03-data-model.md): no storage of its own
- [Configuration](04-configuration.md): environment variables, labels
- [Development](05-development.md): the standalone client, tests
