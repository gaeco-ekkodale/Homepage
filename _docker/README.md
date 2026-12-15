# Homepage

The start page of the gaeco shell, as a micro-frontend. For an admin of a new platform it shows a
setup checklist of three steps (data model, use case, access rights) whose status it reads live from
the Guideline, Ontology, UseCase and Access services; afterwards, and for everyone else, the user's
use cases with what their graph holds. It stores no data.

- **homepage-client**: the micro-frontend, mounted at `MOUNT_ROUTE`.

The client id `core-homepage` must contain `homepage`: the PluginHost renders the plugin whose id
contains it at `/`, in place of its built-in start page. A service that does not answer is shown as
not reachable, not as a step not done.
