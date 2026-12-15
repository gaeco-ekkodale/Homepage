# Data model

The Homepage stores no data of its own: no database, no files. Everything it shows is read from the
other services on every mount ([How the status is derived](01-architecture.md#how-the-status-is-derived)).
Only the confirmation of the *Setup complete* dialog is kept in the browser (`useSetupAcknowledged`).
