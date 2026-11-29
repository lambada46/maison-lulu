# Maison Lulu — vérifications avant le lancement

## Domaine et Pages
- [x] maison-lulu.fr actif dans Cloudflare Pages > Custom domains
- [x] https://maison-lulu.fr et HTTPS fonctionnent
- [ ] www redirige vers le domaine principal
- [ ] Vérifier les DNS MX / SPF / DKIM de la boîte de réception

## Formulaire
- [x] Domaine d'envoi Resend vérifié
- [x] RESEND_API_KEY, DEVIS_TO_EMAIL, DEVIS_FROM_EMAIL configurés dans Cloudflare (vérifier le scope Production et tester)
- [ ] Soumission réelle réussie, e-mail reçu et réponse au client testée
- [ ] Protection anti-abus + rate limiting avant les Google Ads
- [ ] Prévoir la sauvegarde des leads en base plutôt que de dépendre de l'e-mail seul

## Conformité commerciale et juridique
- [ ] Valider les coûts et les tarifs affichés (les trois prix sont provisoires)
- [ ] Définir minima de commande, aire de livraison, frais, modalités d'annulation et allergènes
- [ ] Compléter mentions légales, identification de l'éditeur, hébergeur et informations de contact
- [ ] Finaliser la politique de confidentialité, durée de conservation et droits RGPD
- [ ] Remplacer les images de référence par des photographies des produits réels
- [ ] Tester la chaîne de froid et les descriptions des prestations réelles

## SEO & mesure
- [x] Titres et descriptions spécifiques pour les pages Entreprises et Particuliers
- [x] Sitemap et robots préparés
- [x] Parcours de devis instrumenté pour GA4 avec consentement
- [ ] Créer la propriété GA4 et définir NEXT_PUBLIC_GA_MEASUREMENT_ID dans Cloudflare **au moment du lancement**, si vous souhaitez GA4
- [ ] Tester le consentement, les événements et la conversion finale sans données personnelles
- [ ] Enlever noindex de src/app/layout.tsx ET disallow de src/app/robots.ts lors du lancement
- [ ] Vérifier la propriété Google Search Console et soumettre sitemap.xml
- [ ] Connecter Google Ads, ne compter comme conversion principale que les demandes réellement transmises
- [ ] Tester mobile et build de production

## Backlog — extensions commerciales

### Festival d’Avignon — buffets de loge
- [x] Page provisoire `/festival-avignon/` créée avec présentation de trois formats
- [x] Formulaire personnalisé et endpoint `/api/festival` implémentés
- [x] Lien vers la page ajouté au pied de page
- [ ] **P0** Vérifier la publication de la page et tester le formulaire jusqu’à réception de l’e-mail
- [ ] **P1** Définir les prestations, tarifs, conditions, délais, livraisons et contraintes des théâtres
- [ ] **P1** Étudier SEO et prospection des compagnies pour le Festival 2027

### Restaurants fondateurs
- [x] Liens ajoutés sur le site vers https://chez-lulu.fr/ et https://mamma-corsica.fr/
- [ ] **P1** Vérifier les liens et leur rendu sur ordinateur et mobile

## Identité & photographies
- [x] Images provisoires des trois formules et du hero importées ; chemins PNG adaptés au code
- [x] Favicon SVG monogramme « L » vert olive et point terracotta implémenté
- [ ] **P0** Confirmer que le dernier déploiement sert bien les images (404 signalés auparavant)
- [ ] **P1** Vérifier l’affichage du favicon en clair / sombre et sur mobile
- [ ] **P1** Ajouter des photos pour Entreprises, Particuliers et Savoir-faire
- [ ] **P2** Remplacer à terme les images IA par des photos réelles

## Priorités de la prochaine session
1. **P0** Vérifier le dernier build Cloudflare, les pages et les images publiques
2. **P0** Tester de bout en bout les demandes de devis standard et Festival (réception Resend)
3. **P0** Valider tarifs, conditions commerciales et pages légales / RGPD avant ouverture et indexation
4. **P1** Vérifier mobile, favicon, et compléter les visuels
5. **P1** Configurer analytics, Search Console, conversions et préparer la prospection Festival / Google Ads

_Statut « implémenté » = présent dans le dépôt ; fonctionnement public à valider._
