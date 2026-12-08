# Liora Launchpad sandbox

This local development sandbox hosts the existing Customers, Invoices and Claims apps in one Fiori shell. It is not a production launchpad.

From this directory, install dependencies with `npm install`, then start the shell with `npm start`. The three app directories must remain siblings of this directory. The individual app servers do not need to be running.

Open `http://localhost:18080/index.html` if the browser does not open automatically. Select **Launchpad Sandbox** in the shell header to return to the tiles.

The SAP sandbox also includes a sample application. To hide it, open the user menu, choose **Edit Current Page**, remove the **Navigation Sample App** tile, and close editing. The empty **Sample Applications** section then disappears. This is a local sandbox personalization, not a change to the shared configuration.

The shell uses the configured ABAP Cloud service and SAP Fiori tools reentrance-ticket authentication. Changes made in the apps affect live data. The local server must remain running while the shell is open.
