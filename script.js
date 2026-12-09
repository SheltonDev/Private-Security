// Menu mobile
const burger=document.querySelector('.burger'),nav=document.getElementById('nav');
burger.addEventListener('click',()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)});

// (1) NOVO: endereço do Formspree. Troque SEU_ID pelo código da sua conta.
const ENDPOINT='https://formspree.io/f/xzegzadz';

// Formulários: validação e envio por e-mail
document.querySelectorAll('.form').forEach(f=>{
  const out=f.querySelector('.msg'),btn=f.querySelector('button');
  f.addEventListener('submit',e=>{
    e.preventDefault();
    let ok=true;
    f.querySelectorAll('input,textarea,select').forEach(i=>{
      const bad=!i.value.trim()||(i.type==='email'&&!/^\S+@\S+\.\S+$/.test(i.value));
      i.classList.toggle('invalid',bad);if(bad)ok=false;
    });
    if(!ok){out.textContent='Preencha todos os campos corretamente.';return}

    // (2) NOVO: envio dos dados (substitui o antigo out.textContent e f.reset)
    const dados=new FormData(f);
    dados.append('_subject',f.id==='proposta'?'Novo pedido de proposta':'Nova mensagem de contacto');
    btn.disabled=true;out.textContent='A enviar...';
    fetch(ENDPOINT,{method:'POST',headers:{Accept:'application/json'},body:dados})
      .then(r=>{if(!r.ok)throw new Error();out.textContent='Obrigado! Recebemos o seu pedido e vamos responder em breve.';f.reset()})
      .catch(()=>{out.textContent='Não foi possível enviar. Ligue-nos: 86 388 8288.'})
      .finally(()=>{btn.disabled=false});
  });
});
