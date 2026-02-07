/**
 * EXEMPLE COMPLET : sap.ui.require avec lazy loading, chargement conditionnel et gestion d'erreurs
 * 
 * Scénario : Une application avec différents profils utilisateurs (Admin, Manager, Employee)
 * Chaque profil a son propre contrôleur qui est chargé dynamiquement selon le rôle
 */

// ========================================
// 1. DÉFINITION DES CONTRÔLEURS (3 fichiers séparés normalement)
// ========================================

// Fichier: controller/AdminController.js
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function(Controller, MessageToast) {
    "use strict";
    
    /**
     * Contrôleur pour les administrateurs
     * Contient des fonctionnalités avancées (gestion utilisateurs, paramètres système)
     */
    return Controller.extend("my.app.controller.AdminController", {
        
        onInit: function() {
            console.log("AdminController initialisé");
        },
        
        /**
         * Méthode spécifique aux administrateurs
         */
        showAdminPanel: function() {
            MessageToast.show("🔧 Panneau Administrateur - Accès complet au système");
            
            // Logique admin : gestion utilisateurs, logs système, etc.
            this._loadSystemSettings();
            this._loadUserManagement();
        },
        
        _loadSystemSettings: function() {
            console.log("Chargement des paramètres système...");
        },
        
        _loadUserManagement: function() {
            console.log("Chargement de la gestion des utilisateurs...");
        }
    });
});

// ========================================

// Fichier: controller/ManagerController.js
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function(Controller, MessageToast) {
    "use strict";
    
    /**
     * Contrôleur pour les managers
     * Contient des fonctionnalités de gestion d'équipe et rapports
     */
    return Controller.extend("my.app.controller.ManagerController", {
        
        onInit: function() {
            console.log("ManagerController initialisé");
        },
        
        /**
         * Méthode spécifique aux managers
         */
        showManagerPanel: function() {
            MessageToast.show("📊 Panneau Manager - Gestion d'équipe et rapports");
            
            // Logique manager : rapports, approbations, KPIs
            this._loadTeamReports();
            this._loadApprovalQueue();
        },
        
        _loadTeamReports: function() {
            console.log("Chargement des rapports d'équipe...");
        },
        
        _loadApprovalQueue: function() {
            console.log("Chargement des demandes d'approbation...");
        }
    });
});

// ========================================

// Fichier: controller/EmployeeController.js
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function(Controller, MessageToast) {
    "use strict";
    
    /**
     * Contrôleur pour les employés standards
     * Contient des fonctionnalités basiques (consultation, saisie)
     */
    return Controller.extend("my.app.controller.EmployeeController", {
        
        onInit: function() {
            console.log("EmployeeController initialisé");
        },
        
        /**
         * Méthode spécifique aux employés
         */
        showEmployeePanel: function() {
            MessageToast.show("👤 Panneau Employé - Fonctionnalités standards");
            
            // Logique employé : consultation données, saisie temps
            this._loadMyData();
            this._loadTimesheet();
        },
        
        _loadMyData: function() {
            console.log("Chargement de mes données personnelles...");
        },
        
        _loadTimesheet: function() {
            console.log("Chargement de ma feuille de temps...");
        }
    });
});

// ========================================
// 2. CONTRÔLEUR PRINCIPAL - CHARGEMENT DYNAMIQUE AVEC sap.ui.require
// ========================================

// Fichier: controller/Main.controller.js
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/m/MessageToast"
], function(Controller, MessageBox, MessageToast) {
    "use strict";
    
    return Controller.extend("my.app.controller.Main", {
        
        onInit: function() {
            // Simuler la récupération du rôle utilisateur
            this._sUserRole = this._getUserRole();
            console.log("Rôle utilisateur détecté:", this._sUserRole);
        },
        
        /**
         * Simule la récupération du rôle depuis le backend
         * Dans une vraie app, ceci viendrait d'un service OData ou API
         */
        _getUserRole: function() {
            // Simulation - en prod, ça viendrait du backend
            var aRoles = ["admin", "manager", "employee"];
            return aRoles[Math.floor(Math.random() * aRoles.length)];
        },
        
        /**
         * LAZY LOADING + CHARGEMENT CONDITIONNEL + GESTION D'ERREURS
         * 
         * Cette méthode charge dynamiquement le bon contrôleur selon le rôle
         * Le contrôleur n'est chargé QUE quand l'utilisateur clique (lazy loading)
         */
        onOpenRolePanel: function() {
            
            var that = this;
            var sControllerPath; // Chemin du contrôleur à charger
            
            // ==========================================
            // CHARGEMENT CONDITIONNEL
            // Détermine quel contrôleur charger selon le rôle
            // ==========================================
            
            if (this._sUserRole === "admin") {
                // Administrateur : charge AdminController
                sControllerPath = "my/app/controller/AdminController";
                console.log("🔐 Chargement du contrôleur Admin...");
                
            } else if (this._sUserRole === "manager") {
                // Manager : charge ManagerController
                sControllerPath = "my/app/controller/ManagerController";
                console.log("📋 Chargement du contrôleur Manager...");
                
            } else if (this._sUserRole === "employee") {
                // Employé : charge EmployeeController
                sControllerPath = "my/app/controller/EmployeeController";
                console.log("👔 Chargement du contrôleur Employee...");
                
            } else {
                // Rôle inconnu : affiche erreur sans charger de contrôleur
                MessageBox.error("Rôle utilisateur inconnu: " + this._sUserRole);
                return;
            }
            
            // ==========================================
            // LAZY LOADING AVEC sap.ui.require
            // Le contrôleur n'est chargé QUE maintenant (pas au démarrage de l'app)
            // ==========================================
            
            sap.ui.require(
                // 1er paramètre : tableau des modules à charger
                [sControllerPath],
                
                // 2ème paramètre : fonction de succès (callback)
                // Appelée quand le module est chargé avec succès
                function(RoleController) {
                    
                    console.log("✅ Contrôleur chargé avec succès!");
                    
                    // Instancier le contrôleur chargé
                    var oController = new RoleController();
                    
                    // Appeler la méthode onInit si elle existe
                    if (oController.onInit) {
                        oController.onInit();
                    }
                    
                    // Appeler la méthode spécifique selon le rôle
                    if (that._sUserRole === "admin" && oController.showAdminPanel) {
                        oController.showAdminPanel();
                        
                    } else if (that._sUserRole === "manager" && oController.showManagerPanel) {
                        oController.showManagerPanel();
                        
                    } else if (that._sUserRole === "employee" && oController.showEmployeePanel) {
                        oController.showEmployeePanel();
                    }
                    
                    // Message de confirmation
                    MessageToast.show("Panneau " + that._sUserRole + " chargé!");
                },
                
                // 3ème paramètre : fonction d'erreur (facultatif mais recommandé)
                // Appelée si le chargement échoue
                function(oError) {
                    
                    console.error("❌ Erreur lors du chargement du contrôleur:", oError);
                    
                    // Afficher un message d'erreur convivial à l'utilisateur
                    MessageBox.error(
                        "Impossible de charger le panneau " + that._sUserRole + ".\n\n" +
                        "Détails techniques: " + oError.message,
                        {
                            title: "Erreur de chargement",
                            actions: [MessageBox.Action.OK],
                            onClose: function() {
                                // Optionnel : rediriger vers page d'accueil ou autre action
                                console.log("L'utilisateur a fermé la boîte de dialogue d'erreur");
                            }
                        }
                    );
                    
                    // Log détaillé pour le débogage
                    console.log("Chemin du module qui a échoué:", sControllerPath);
                    console.log("Stack trace:", oError.stack);
                }
            );
        },
        
        /**
         * EXEMPLE AVANCÉ : Charger plusieurs modules en parallèle
         * 
         * Utile quand plusieurs dépendances sont nécessaires
         */
        onOpenAdvancedPanel: function() {
            
            // Charger plusieurs modules en même temps
            sap.ui.require([
                "my/app/utils/Formatter",      // Module 1
                "my/app/utils/Validator",      // Module 2
                "my/app/controller/Helper"     // Module 3
            ],
            function(Formatter, Validator, Helper) {
                // SUCCÈS : Les 3 modules sont chargés
                console.log("✅ Tous les modules chargés!");
                
                // Utiliser les modules
                var sFormattedDate = Formatter.formatDate(new Date());
                var bIsValid = Validator.validateEmail("test@example.com");
                Helper.doSomething();
                
                MessageToast.show("Panneau avancé prêt!");
            },
            function(oError) {
                // ERREUR : Au moins un module a échoué
                console.error("❌ Erreur lors du chargement des modules:", oError);
                MessageBox.error("Impossible de charger tous les composants nécessaires.");
            });
        },
        
        /**
         * EXEMPLE : Chargement conditionnel basé sur une feature flag
         * 
         * Charge des fonctionnalités expérimentales seulement si activées
         */
        onOpenExperimentalFeature: function() {
            
            // Vérifier si la feature est activée (depuis config ou backend)
            var bExperimentalEnabled = this._isExperimentalFeatureEnabled();
            
            if (bExperimentalEnabled) {
                
                console.log("🧪 Chargement de la fonctionnalité expérimentale...");
                
                sap.ui.require([
                    "my/app/controller/ExperimentalController"
                ],
                function(ExperimentalController) {
                    console.log("✅ Fonctionnalité expérimentale chargée!");
                    var oController = new ExperimentalController();
                    oController.showExperimentalUI();
                },
                function(oError) {
                    console.error("❌ Erreur fonctionnalité expérimentale:", oError);
                    MessageBox.warning("La fonctionnalité expérimentale n'est pas disponible.");
                });
                
            } else {
                MessageBox.information("Cette fonctionnalité n'est pas encore activée pour votre compte.");
            }
        },
        
        _isExperimentalFeatureEnabled: function() {
            // Simulation - en prod, viendrait d'une config ou API
            return Math.random() > 0.5;
        }
    });
});

// ========================================
// RÉSUMÉ DES CONCEPTS UTILISÉS
// ========================================

/**
 * 1. DÉFINITION DE MODULES (sap.ui.define)
 *    - AdminController, ManagerController, EmployeeController
 *    - Chaque contrôleur est un module séparé
 * 
 * 2. LAZY LOADING (chargement paresseux)
 *    - Les contrôleurs ne sont PAS chargés au démarrage
 *    - Ils sont chargés SEULEMENT quand l'utilisateur clique
 *    - Améliore les performances (bundle plus petit au démarrage)
 * 
 * 3. CHARGEMENT CONDITIONNEL
 *    - Détermine quel contrôleur charger selon le rôle (if/else)
 *    - Évite de charger du code inutile
 *    - Peut être basé sur: rôles, features flags, configuration, etc.
 * 
 * 4. GESTION D'ERREURS
 *    - 3ème paramètre de sap.ui.require() pour capturer les erreurs
 *    - Affichage de messages conviviaux à l'utilisateur
 *    - Logging détaillé pour le débogage
 * 
 * 5. CHARGEMENT MULTIPLE
 *    - Charger plusieurs modules en parallèle
 *    - Utile pour les dépendances multiples
 * 
 * AVANTAGES:
 * ✅ Performance : charge seulement le nécessaire
 * ✅ Flexibilité : adapte le chargement aux conditions
 * ✅ Robustesse : gère les erreurs proprement
 * ✅ Maintenabilité : code modulaire et séparé
 */
