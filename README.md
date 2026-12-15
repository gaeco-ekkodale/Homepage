<div align="center">
  <img src="https://raw.githubusercontent.com/gaeco-ekkodale/.github/main/assets/gaeco_logo_horizontal_color.png" width="200" alt="gaeco logo">

  # Homepage

  <em>The start page of the gaeco platform, delivered as a micro-frontend with live setup status.</em>

  [![License](https://img.shields.io/badge/license-fair--code-blue.svg)](LICENSE.md)
  [![Version](https://img.shields.io/github/v/release/gaeco-ekkodale/Homepage)](../../releases)

  [gaeco-ekkodale Organization](https://github.com/gaeco-ekkodale) · [All Repos](https://github.com/orgs/gaeco-ekkodale/repositories)
</div>

---

gaeco (Graphs for Architecture, Engineering, Construction, Operations) is an event-driven microservice platform for BIM data management. It translates external building-industry standards (IFC, IBPDI, Brick Schema, ASHRAE 223 and others) into a shared, versioned classification and relationship model (Guideline + Ontology) and exposes consistent, graph-based building data (Instance) across use cases and departments — without forcing every consumer onto one rigid schema. Built for organizations managing building/portfolio data across disconnected departmental systems (construction, facilities management, leasing, accounting) that need automatic, reliable data propagation instead of manual, error-prone hand-offs.

> This project is licensed under the [Source Available](LICENSE.md). Source code is viewable and usable; commercial use is restricted.

# Homepage

The Homepage (`core-homepage`) is the start page the [PluginHost](https://github.com/gaeco-ekkodale/PluginHost)
shows at `/`. For an admin of a new platform it is a setup checklist of three steps (data model, use
case, access rights) whose status it reads live from the services; once the setup is done, and for
everyone else, it lists the user's use cases with what their graph holds. It stores no data of its
own. It is a client only: there is no server.

## Running it

The Homepage is part of the gaeco platform and runs as the package `core-homepage`. To run the
platform, follow the [quick start](https://github.com/gaeco-ekkodale/gaeco).

## Develop locally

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

## Documentation

- [docs/user/](docs/user/README.md): the setup checklist and the start page
- [docs/developer/](docs/developer/README.md): architecture, the calls it sends, configuration,
  development
- Platform: [user guide](https://github.com/gaeco-ekkodale/gaeco/tree/main/docs/user)

## License

[Source Available](LICENSE.md). Report vulnerabilities as described in [SECURITY.md](SECURITY.md).
