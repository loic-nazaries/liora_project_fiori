# Application Details

|               |
| ------------- |
|**Generation Date and Time**<br>Mon Dec 07 2026 22:00:56 GMT+0100 (Central European Standard Time)|
|**App Generator**<br>SAP Fiori Application Generator|
|**App Generator Version**<br>1.33.0|
|**Generation Platform**<br>Visual Studio Code|
|**Template Used**<br>List Report Page V4|
|**Service Type**<br>File|
|**Metadata File**<br>customers-metadata.xml|
|**Module Name**<br>customers|
|**Application Title**<br>Customers|
|**Namespace**<br>|
|**UI5 Theme**<br>sap_horizon|
|**UI5 Version**<br>1.154.0|
|**Enable TypeScript**<br>False|
|**Add Eslint configuration**<br>True, see https://www.npmjs.com/package/@sap-ux/eslint-plugin-fiori-tools#rules for the eslint rules.|
|**Main Entity**<br>Customers|

## Purpose

Create and maintain customer identity and contact details.

## Starting the generated app

- This app has been generated using the SAP Fiori tools - App Generator, as part of the SAP Fiori tools suite.  To launch the generated application, run the following from the generated application root folder:

```node
    npm start
```

> This uses the configured ABAP Cloud service and requires an authorized SAP Fiori tools system connection with `reentrance-ticket` authentication. Changes in the app affect live data.

- To run the application with mock data instead, run the following from the generated app root folder:

```node
    npm run start-mock
```

## Pre-requisites

1. Active NodeJS LTS (Long Term Support) version and associated supported NPM version.  (See [Node.js](https://nodejs.org))
2. An authorized SAP Fiori tools system connection with `reentrance-ticket` authentication.
3. Access to the ABAP Cloud service configured for this application.
