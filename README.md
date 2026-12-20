# Coffee Shop Mini App

Frontend Mini App TCMPP pour une boutique de café, connecté à l'API REST Coffee Shop V1.

## Périmètre V1

- Accueil et mise en avant des produits
- Catalogue, recherche et filtres par catégorie
- Détail d'un produit
- Favoris persistés localement
- Panier local et vérification des disponibilités
- Création et suivi des commandes
- Navigation principale : Accueil, Catalogue, Favoris, Panier, Commandes

## Backend

- API V1 : https://coffee-shop-api-ic50.onrender.com/api/v1
- Documentation : https://coffee-shop-api-ic50.onrender.com/docs/v1
- Le frontend utilise exclusivement les contrats V1.
- Les prix et les totaux sont toujours recalculés et validés par le backend.
- L'en-tête `X-Msisdn` identifie les requêtes de commandes V1 ; il ne constitue pas une authentification forte.

## Principes d'architecture

- S'appuyer sur le boilerplate TCMPP de référence de la formation.
- Isoler les appels HTTP dans une couche API et la logique métier dans des services.
- Centraliser l'accès au stockage natif TCMPP dans un `StorageService`.
- Ne jamais accéder directement au stockage natif depuis l'interface.
- Conserver dans le panier les identifiants produits et les quantités, jamais les prix comme source de vérité.
- Gérer les commandes avec un identifiant de transaction stable et ne vider le panier qu'après confirmation fiable.
- Centraliser les états de chargement, erreurs et états vides.
- Ne pas supprimer silencieusement les favoris ou articles devenus indisponibles.

## Direction visuelle

Interface mobile premium inspirée de l'univers du café : noir profond, brun café, caramel et tons crème. Les informations commerciales affichées doivent provenir de l'API ; aucune note, certification ou popularité ne sera inventée.

## État du projet

Initialisation du dépôt. Les choix d'architecture détaillés, leurs justifications et les validations sont consignés dans le document Notion de référence :
[Coffee Shop Mini App V1 — Architecture de référence](https://app.notion.com/p/43cc7ea1c41781719bb9f40ff3bfb36a).

Les contrats de commande et l'idempotence du backend restent à vérifier dans Swagger avant l'implémentation du parcours de commande.
