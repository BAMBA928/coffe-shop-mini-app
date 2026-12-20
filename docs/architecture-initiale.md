# Architecture initiale — Coffee Shop Mini App V1

## Choix techniques
- TCMPP natif : JavaScript, WXML et WXSS, conformément au boilerplate de formation.
- API REST isolée dans `utils/api/`.
- Persistance native encapsulée dans `StorageService`.
- Identité hôte isolée dans `IdentityService`.
- Configuration et clés de stockage centralisées.
- Navigation principale par cinq onglets natifs TCMPP.

## Pourquoi ne pas reprendre tout le boilerplate ?
Le boilerplate inclut un broker de session, un jeton Bearer, des plugins de paiement Orange Money et des services propres à d'autres applications. Le backend Coffee Shop V1 utilise directement l'API REST et l'en-tête `X-Msisdn` pour les commandes. Copier ces mécanismes créerait une authentification et un flux de paiement non conformes au contrat V1.

## Limites actuelles
- L'adaptateur d'identité hôte n'est pas encore raccordé au SDK TCMPP.
- Le parcours de commande est volontairement absent jusqu'à validation de l'idempotence dans Swagger.
- Le projet doit être ouvert dans TCMPP DevTools pour une compilation réelle ; aucune compilation locale n'a été revendiquée.

## Étape suivante
Raccorder l'identité fournie par Max It, puis vérifier les réponses réelles de `GET /categories` et `GET /products` avant de construire les composants catalogue.
