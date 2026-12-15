# The setup checklist

An admin of a new platform sees the **Setup checklist**: the three steps that prepare the platform,
each building on the one above.

| Step | What it is | Where it is done |
|---|---|---|
| 1. Define your data model | a guideline (classifications and their properties) and an ontology (allowed relationships) | [PlatformConfig](https://github.com/gaeco-ekkodale/PlatformConfig), Data model |
| 2. Create a UseCase | the context in which data is viewed and edited; permissions and data both hang off it | PlatformConfig, Use cases |
| 3. Assign permissions | per use case and user group, read and write access down to the single property | [Access-Service](https://github.com/gaeco-ekkodale/Access-Service) |

Each row says what it found, e.g. "1 guideline, 1 ontology", or that nothing is there yet, and links
to the module that does the step. Access rights refer to the properties of a guideline within a use
case, so step 3 offers nothing before steps 1 and 2 are done.

A service that does not answer is shown as not reachable, with the reason, not as a step not done.
**Re-check** asks the services again. When all steps are done, the dialog **Setup complete** appears;
after **OK** the page shows the use cases ([the start page](02-start-page.md)). Should a step be
found open later, the checklist comes back.

On a local platform the page can also show how to load the demo data instead of doing the steps by
hand; see the [quick start](https://github.com/gaeco-ekkodale/gaeco).
