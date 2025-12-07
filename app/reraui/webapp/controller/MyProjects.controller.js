sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent",
    "sap/m/MessageToast"
], function (Controller, UIComponent, MessageToast) {
    "use strict";

    return Controller.extend("reraui.controller.MyProjects", {
        
        onInit: function () {
            var oProjectModel = this.getOwnerComponent().getModel("projectModel");
            this.getView().setModel(oProjectModel, "projectModel");
        },

        getRouter: function() {
            return UIComponent.getRouterFor(this);
        },

        onSearch: function(oEvent) {
            var sQuery = oEvent.getParameter("query");
            MessageToast.show("Searching for: " + sQuery);
            // TODO: Implement search logic
        },

        onFilterPress: function() {
            MessageToast.show("Filter dialog - Coming Soon");
            // TODO: Implement filter dialog
        },

        onRequestNewProject: function() {
            MessageToast.show("Request New Project - Coming Soon");
            // TODO: Navigate to new project creation form
        },

        // Footer Event Handlers
        onFooterServiceLinkPress: function(oEvent) {
            var sText = oEvent.getSource().getText();
            MessageToast.show("Service: " + sText);
        },

        onFooterChannelIconPress: function(oEvent) {
            MessageToast.show("Service Channel Selected");
        },

        onFooterBottomLinkPress: function(oEvent) {
            var sText = oEvent.getSource().getText();
            MessageToast.show(sText + " - Coming Soon");
        }
    });
});