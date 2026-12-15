# Interfaces

The Homepage offers no API, no SignalR hub and no Kafka topic, and uses no Contracts or Projection
package. It only reads from the other services, with the user's token:

| Service | Call | For |
|---|---|---|
| [Guideline-Service](https://github.com/gaeco-ekkodale/Guideline-Service) | `GET /guidelines` | step 1: guidelines uploaded |
| [Ontology-Service](https://github.com/gaeco-ekkodale/Ontology-Service) | `GET /Ontologies` | step 1: ontologies uploaded |
| [UseCase-Service](https://github.com/gaeco-ekkodale/UseCase-Service) | `GET /api/UseCases` | step 2: use cases; the cards of the start page |
| [Access-Service](https://github.com/gaeco-ekkodale/Access-Service) | `GET /api/AccessRules/usecases` | step 3: use cases with access rights; whether the user is an admin of the access rights |
| [Instance-Service](https://github.com/gaeco-ekkodale/Instance-Service) | `GET /api/UseCases`, `GET /{useCaseId}/Navigation/classificationCounts` | which use cases the Instance app opens; what the graph of a use case holds |
