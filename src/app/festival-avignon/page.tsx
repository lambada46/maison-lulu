import type { Metadata } from 'next';
import { FestivalForm } from '@/components/festival-form';
import Link from 'next/link';

export const metadata: Metadata = {
 title: 'Buffets de loge — Festival d’Avignon',
 description: 'Buffets de loge, repas froids et collations pour compagnies, artistes et équipes du Festival d’Avignon. Demandez votre devis personnalisé Maison Lulu.',
};

export default function FestivalPage() {
 return <main className="festival-page">
  <section className="container festival-hero">
   <p className="eyebrow">MAISON LULU · FESTIVAL D’AVIGNON</p>
   <h1>En coulisses,<br/><em>on s’occupe de la table.</em></h1>
   <p>Pour les compagnies, artistes et équipes du spectacle : des buffets froids, des repas à partager et des collations pensés pour le rythme du festival.</p>
   <a className="button" href="#demande">Demander un devis personnalisé ↓</a>
  </section>
  <section className="festival-offers"><div className="container">
   <p className="eyebrow">UN FORMAT ADAPTÉ À VOTRE ÉQUIPE</p>
   <h2>De bonnes choses.<br/><em>Sans complication.</em></h2>
   <div className="festival-options">
    <article><span>01</span><h3>Buffets de loge</h3><p>Une sélection de préparations froides, généreuses et faciles à partager.</p></article>
    <article><span>02</span><h3>Repas d’équipe</h3><p>Des plats et salades à partager selon le nombre de personnes et les préférences alimentaires.</p></article>
    <article><span>03</span><h3>Collations & apéritifs</h3><p>Pour accompagner une répétition, accueillir une troupe ou réunir une équipe.</p></article>
   </div>
   <p className="festival-note">Offre en préparation. Disponibilité, horaires, accès et livraison à confirmer sur devis.</p>
  </div></section>
  <section className="container festival-contact" id="demande">
   <div><p className="eyebrow">VOTRE PROJET</p><h2>Parlons de<br/><em>vos coulisses.</em></h2><p>Précisez le lieu, les dates, le nombre de personnes et vos besoins. Nous préparerons une proposition personnalisée, sans engagement.</p><Link className="text-link" href="/nos-formules">Découvrir nos formules classiques ↗</Link></div>
   <FestivalForm/>
  </section>
 </main>;
}
