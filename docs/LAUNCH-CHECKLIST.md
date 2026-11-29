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

### P1 — Festival d’Avignon : buffets de camarim / loges d’artistes
- [ ] Étudier l’offre dédiée aux équipes du Festival d’Avignon (artistes, compagnies, techniciens, lieux de spectacle) : buffets de loge, repas froids, collations, horaires atypiques, livraison et contraintes d’accès
- [ ] Définir les formats et prix adaptés aux commandes de petites et moyennes équipes, contraintes alimentaires, délais de commande, service et packaging
- [ ] Vérifier les mots-clés et la demande avant de créer une page dédiée (hypothèse : `/festival-avignon/` ou `/buffets-loges/`)
- [ ] Si le potentiel est confirmé, concevoir une page SEO / landing avec formulaire prérempli « Festival », appels à l’action et suivi des leads
- [ ] Préparer la campagne de prospection et Google Ads suffisamment en amont du Festival 2027, sans attendre la haute saison

### P1 — Liens vers les maisons fondatrices
- [ ] Ajouter des liens externes explicites vers les sites officiels de Chez Lulu et de Mamma Corsica, idéalement dans la section histoire / savoir-faire et dans le footer
- [ ] Vérifier les URL officielles avant intégration (ne pas inventer l’adresse de Mamma Corsica)
- [ ] Utiliser un libellé naturel : « Deux maisons, une même envie de bien recevoir » ; ne pas détourner les CTA de devis

## Visuels temporaires
- [x] Images des trois formules ajoutées sur GitHub et reliées au site
- [x] Image provisoire du hero ajoutée par le propriétaire au dépôt (contrôle visuel après déploiement à faire)
- [ ] Remplacer à terme les images IA de référence par des photos représentatives de prestations réellement proposées
