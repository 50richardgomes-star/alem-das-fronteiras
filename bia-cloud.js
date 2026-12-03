'use strict';
/* Bia premium: IA generativa via servidor privado. Bia local permanece como fallback. */
(()=>{
 const form=document.getElementById('chatForm'),input=document.getElementById('chatInput'),chat=document.getElementById('chatMessages');
 if(!form||!input||!chat)return;
 const history=[];let enabled=false,busy=false;
 const status=document.createElement('small');status.id='biaAIStatus';status.setAttribute('aria-live','polite');status.style.cssText='display:block;padding:7px 12px;color:#8c4c2d;font-size:12px';status.textContent='Bia local • Conversas avançadas disponíveis ao conectar a IA.';form.parentNode.insertBefore(status,form);
 const original=form.onsubmit;
 const quick=document.createElement('div');quick.className='biaQuick';quick.style.cssText='display:flex;gap:5px;flex-wrap:wrap;padding:7px 10px';
 for(const [label,message] of [['✨ Estou indeciso','Não sei para onde viajar. Você pode me ajudar a escolher?'],['🧭 Monte um roteiro','Quero montar um roteiro personalizado. O que você precisa saber?'],['💰 Meu orçamento','Me ajude a organizar meu orçamento de viagem'],['🌴 Compare destinos','Compare destinos de praia e natureza para mim']]){
  const btn=document.createElement('button');btn.type='button';btn.textContent=label;btn.style.cssText='border:1px solid #d6b89d;border-radius:16px;background:#fff8ef;padding:6px 9px;font-size:12px;cursor:pointer';btn.onclick=()=>{input.value=message;input.focus();form.requestSubmit();};quick.append(btn);
 }
 form.parentNode.insertBefore(quick,form);
 function bubble(kind,txt){const el=document.createElement('p');el.className=kind==='user'?'userMsg':'bot';el.style.whiteSpace='pre-line';el.textContent=txt;chat.append(el);chat.scrollTop=chat.scrollHeight;return el;}
 function quizLink(){const a=document.createElement('a');a.href='#quiz';a.textContent='✨ Fazer o Quiz de Viagens';a.className='biaQuizLink';a.style.cssText='display:inline-block;margin:7px 12px;padding:9px 13px;border-radius:12px;background:#b65e2e;color:white;font-weight:700;text-decoration:none';chat.append(a);}
 async function health(){try{const r=await fetch('/api/health',{cache:'no-store'});const x=await r.json();enabled=!!(r.ok&&x.ready);status.textContent=enabled?'● Bia IA conectada • Conversa avançada':'○ Bia local • Para IA avançada, configure o servidor';}catch{enabled=false;status.textContent='○ Bia local • Abra pelo servidor para ativar a IA';}}
 health();
 form.onsubmit=async e=>{
  if(!enabled){if(original)return original.call(form,e);return;}
  e.preventDefault();if(busy)return;const q=input.value.trim();if(!q)return;
  input.value='';bubble('user',q);const pending=bubble('bot','Bia está pensando…');busy=true;const send=form.querySelector('[type="submit"]');if(send)send.disabled=true;
  try{
   const d=typeof data!=='undefined'?data:{};
   const context={trip:d.trip||{},favorites:d.favorites||[],tasks:(d.tasks||[]).slice(0,35),expenses:(d.expenses||[]).slice(0,40),destinations:typeof cities!=='undefined'?cities.map(c=>({id:c.id,name:c.name,state:c.state,description:c.desc,hotels:c.hotels,food:c.food,spots:c.spots})):[]};
   const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),45000);let response;
   try{response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:q,history:history.slice(-20),context}),signal:ctrl.signal});}finally{clearTimeout(timer);}
   const body=await response.json();if(!response.ok||!body.answer)throw Error(body.error||'Não foi possível responder');
   pending.textContent=body.answer;
   history.push({role:'user',content:q},{role:'assistant',content:body.answer});if(history.length>24)history.splice(0,history.length-24);
   const normalized=q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
   if(/indecis|confus|em duvida|nao sei (pra|para) onde|qual destino escolher|onde viajar/.test(normalized))quizLink();
  }catch(err){pending.textContent='Não consegui conectar à IA agora. Sua pergunta não foi perdida: '+q+'\nTente enviar novamente ou use a Bia local abrindo o site sem o servidor. ('+err.message+')';status.textContent='Conexão com IA instável • Tente novamente';}
  finally{busy=false;if(send)send.disabled=false;chat.scrollTop=chat.scrollHeight;}
 };
})();
