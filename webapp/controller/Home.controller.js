sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("com.demo.routingexercise.controller.Home", {

        onDetailsPress: function () {
            this.getOwnerComponent()
                .getRouter()
                .navTo("details");
        }

    });
});