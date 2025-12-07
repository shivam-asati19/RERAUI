sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent",
    "sap/m/MessageToast"
], function (Controller, UIComponent, MessageToast) {
    "use strict";

    return Controller.extend("reraui.controller.Main", {
        
        getRouter: function() {
            return UIComponent.getRouterFor(this);
        },

        onInit: function () {
            this._model = this.getOwnerComponent().getModel();
            this._loadNavigationItems();

            if (this._model.getProperty("/sideNavigationExpanded") === undefined) {
                this._model.setProperty("/sideNavigationExpanded", true);
            }

            var oRouter = this.getRouter();
            oRouter.attachRouteMatched(this.onRouteMatched, this);
        },

        onRouteMatched: function(oEvent) {
            // Handle route matched if needed
        },

        toggleSideNavigation: function () {
            var bExpanded = this._model.getProperty("/sideNavigationExpanded");
            this._model.setProperty("/sideNavigationExpanded", !bExpanded);
        },

        _loadNavigationItems: function() {
            var oConstantModel = this.getOwnerComponent().getModel();
            var aNavigationItems = oConstantModel.getProperty("/navigationItems");
            if (aNavigationItems) {
                this._model.setProperty("/navigationItems", aNavigationItems);
            }
        },

        onNavigationItemSelect: function(oEvent) {
            var oItem = oEvent.getParameter("item");
            var sKey = oItem.getKey();
            
            var aNavItems = this._model.getProperty("/navigationItems");
            var oNavItem = aNavItems.find(function(item) {
                return item.key === sKey;
            });
            
            if (oNavItem && oNavItem.route) {
                this.getRouter().navTo(oNavItem.route);
            }
        },

        onGovernmentServicesPress: function() {
            MessageToast.show("Government Services - Coming Soon");
        },

        // Header Event Handlers
        onLanguageSwitch: function() {
            MessageToast.show("Language switch - Coming Soon");
            // TODO: Implement language switching logic
        },

        onUserMenuPress: function() {
            MessageToast.show("User Menu - Coming Soon");
            // TODO: Implement user menu popover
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