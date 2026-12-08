# Liora Fiori Applications

Liora is a set of SAP Fiori applications for managing customers, invoices, and
invoice claims. The repository contains **three SAP Fiori elements applications**
and a **local launchpad sandbox** that brings them together in one shell.

> The ABAP Cloud backend code is stored separately and is available [in the following repository](https://github.com/loic-nazaries/liora_project).

## Applications

| Application | Purpose |
| --- | --- |
| [Customers](customers/README.md) | Create and maintain customer identity and contact details. |
| [Invoices](invoices/README.md) | Manage invoices linked to customers. |
| [Claims](claims/README.md) | Submit and review invoice claims and track their status. |
| [Launchpad](launchpad/README.md) | Run the three applications in a local Fiori shell. |

Each business application uses SAP Fiori elements **List Report and Object Page**
templates. Users can browse records in a list and open a record to view its
details. The apps use OData V4 services and include English and French
translations.

## Repository layout

```text
claims/      Claims application
customers/   Customers application
invoices/    Invoices application
launchpad/   Local shell hosting the three applications
```

Each directory is an independent npm project with its own scripts and
dependencies. The launchpad serves the application files directly from the
sibling directories, so keep all four directories together.

## Requirements

- Node.js LTS and npm
- Access to the configured SAP ABAP Cloud system for live data, with SAP Fiori
  tools `reentrance-ticket` authentication

## Run the launchpad

Install dependencies and start the local shell:

```powershell
cd launchpad
npm install
npm start
```

Open [http://localhost:18080/index.html](http://localhost:18080/index.html) if
the browser does not open automatically. Choose an application from the shell
to open it. The individual app servers do not need to be running.

> The launchpad connects to the configured ABAP Cloud service. You need valid authentication, and changes made in the applications affect live data.

## Run an application by itself

From the application directory, install its dependencies and start it:

```powershell
cd customers
npm install
npm start
```

Replace `customers` with `invoices` or `claims` to run a different app. Each
application opens its local Fiori preview and connects to the configured
service.

To run an app with generated mock data instead of live service data, run:

```powershell
npm run start-mock
```

Run this command from the `customers`, `invoices`, or `claims` directory.

## Development commands

Run these commands from the relevant business application directory:

| Command | Description |
| --- | --- |
| `npm start` | Start the app against the configured live service. |
| `npm run start-mock` | Start the app with mock data. |
| `npm run start-local` | Start with the local UI5 configuration. |
| `npm run start-noflp` | Open the app without the Fiori launchpad preview. |
| `npm run build` | Build the application into `dist/`. |
| `npm run lint` | Run ESLint. |
| `npm run int-test` | Start the OPA5 integration test runner with mock data. |

The launchpad has its own `npm start` command, which starts the shell on port
`18080`.
