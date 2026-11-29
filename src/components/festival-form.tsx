'use client';
import { useState, type FormEvent } from 'react';
import Link from 'next/link';

export function FestivalForm() {
 const [state,setState]=useState<'idle'|'sending'|'sent'>('idle');
 const [error,setError]=useState('');
 async function submit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault(); if(state==='sending')return;
  const form=new FormData(e.currentTarget);
  const data=Object.fromEntries(form.entries());
  setState('sending');setError('');
  try {
   const r=await fetch('/api/festival',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)});
   if(!r.ok){const response=await r.json().catch(()=>({}));throw new Error(response.message||'Envoi indisponible.');}
   setState('sent');
  }catch(err){setError(err instanceof Error?err.message:'Impossible d’envoyer la demande.');setState('idle');}
 }
 if(state==='sent')return <div className="festival-sent" role="status"><h3>Merci pour votre demande.</h3><p>Votre message a été transmis. Nous reviendrons vers vous pour préparer une proposition.</p><Link href="/" className="text-link">Retour à l’accueil ↗</Link></div>;
 return <form className="festival-form" onSubmit={submit}>
  <div className="festival-fields">
   <label>Nom et prénom *<input name="name" autoComplete="name" required minLength={2} maxLength={100}/></label>
   <label>E-mail *<input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
   <label>Compagnie / structure<input name="company" maxLength={120}/></label>
   <label>Téléphone<input name="phone" type="tel" autoComplete="tel" maxLength={40}/></label>
   <label>Nombre de personnes *<input name="guests" type="number" min={1} max={2000} defaultValue={20} required/></label>
   <label>Date envisagée<input name="date" type="date"/></label>
   <label className="wide">Lieu / ville *<input name="city" defaultValue="Avignon" maxLength={120} required/></label>
   <label className="wide">Votre projet *<textarea name="message" rows={5} required minLength={10} maxLength={2000} placeholder="Buffet de loge, horaires souhaités, préférences alimentaires, lieu de spectacle…"/></label>
  </div>
  <label className="festival-trap" aria-hidden="true">Site web<input name="website" tabIndex={-1} autoComplete="off"/></label>
  <label className="festival-consent"><input name="consent" type="checkbox" value="yes" required/><span>J’accepte que Maison Lulu utilise ces informations pour répondre à ma demande. <Link href="/politique-de-confidentialite" target="_blank" rel="noopener noreferrer">Confidentialité</Link>.</span></label>
  {error&&<p role="alert" className="devis-error">{error}</p>}
  <button type="submit" className="button" disabled={state==='sending'}>{state==='sending'?'Envoi en cours…':'Envoyer ma demande →'}</button>
  <p className="festival-note">Demande sans engagement. Le service reste soumis à confirmation.</p>
 </form>;
}
