sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"claims/test/integration/pages/ClaimsList.gen",
	"claims/test/integration/pages/ClaimsObjectPage.gen"
], function (JourneyRunner, ClaimsListGenerated, ClaimsObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('claims') + '/test/flp.html#app-preview',
        pages: {
			onTheClaimsListGenerated: ClaimsListGenerated,
			onTheClaimsObjectPageGenerated: ClaimsObjectPageGenerated
        },
        async: true
    });

    return runner;
});

