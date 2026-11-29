// Cloudflare Pages Function, built separately from the static Next.js site.
// Requires RESEND_API_KEY, DEVIS_FROM_EMAIL, DEVIS_TO_EMAIL secrets.
const respond=(body,status=200)=>new Response(JSON.stringify(body),{status,headers:{'content-type':'application/json','cache-control':'no-store'}});
const clean=(s,max)=>typeof s==='string'?s.trim().slice(0,max):'';
const escape=(s)=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export async function onRequestPost({request,env}) {
 if(Number(request.headers.get('content-length')||0)>16000)return respond({message:'Demande trop volumineuse.'},413);
 if(!env.RESEND_API_KEY||!env.DEVIS_FROM_EMAIL||!env.DEVIS_TO_EMAIL)return respond({message:'Formulaire momentanément indisponible.'},503);
 const origin=request.headers.get('origin');
 if(origin){try{if(new URL(origin).host!==new URL(request.url).host)return respond({message:'Origine non autorisée.'},403);}catch{return respond({message:'Origine invalide.'},403);}}
 let data;try{data=await request.json();}catch{return respond({message:'Données invalides.'},400);}
 if(!data||typeof data!=='object'||Array.isArray(data))return respond({message:'Données invalides.'},400);
 if(clean(data.website,200))return respond({ok:true});
 const guests=Number(data.guests),name=clean(data.name,100),email=clean(data.email,254),city=clean(data.city,120),message=clean(data.message,2000);
 if(!Number.isInteger(guests)||guests<1||guests>2000||name.length<2||!/^\S+@\S+\.\S+$/.test(email)||!city||message.length<10||data.consent!=='yes')return respond({message:'Veuillez vérifier les champs obligatoires.'},400);
 const details=[['Nom',name],['E-mail',email],['Compagnie / structure',clean(data.company,120)],['Téléphone',clean(data.phone,40)],['Personnes',guests],['Date',clean(data.date,10)||'À préciser'],['Lieu',city],['Projet',message]];
 const html='<h2>Maison Lulu — Buffet de loge / Festival d’Avignon</h2><table>'+details.map(([k,v])=>'<tr><th align="left">'+escape(k)+'</th><td>'+escape(v)+'</td></tr>').join('')+'</table>';
 try {
  const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{'authorization':'Bearer '+env.RESEND_API_KEY,'content-type':'application/json'},body:JSON.stringify({from:env.DEVIS_FROM_EMAIL,to:[env.DEVIS_TO_EMAIL],reply_to:email,subject:'Maison Lulu — Demande buffet de loge — '+guests+' personnes',html})});
  if(!r.ok){console.error('Festival Resend failure',r.status);return respond({message:'Envoi indisponible, merci de réessayer.'},502);}
 }catch{return respond({message:'Envoi indisponible, merci de réessayer.'},502);}
 return respond({ok:true});
}
export function onRequestGet(){return respond({message:'Méthode non autorisée.'},405);}
