
'use strict';

/* Bia IA — conexão com o servidor do Render.
   A Bia local continua funcionando como alternativa. */

(() => {
  const API_BASE = 'https://alem-das-fronteiras.onrender.com';

  const form = document.getElementById('chatForm');
  const input = document.getElementById('chatInput');
  const chat = document.getElementById('chatMessages');

  if (!form || !input || !chat) return;

  const history = [];
  let enabled = false;
  let busy = false;

  const status = document.createElement('small');
  status.id = 'biaAIStatus';
  status.setAttribute('aria-live', 'polite');
  status.style.cssText =
    'display:block;padding:7px 12px;color:#8c4c2d;font-size:12px';
  status.textContent = 'Conectando a Bia IA...';
  form.parentNode.insertBefore(status, form);

  const original = form.onsubmit;

  const quick = document.createElement('div');
  quick.className = 'biaQuick';
  quick.style.cssText =
    'display:flex;gap:5px;flex-wrap:wrap;padding:7px 10px';

  const prompts = [
    ['✨ Estou indeciso', 'Não sei para onde viajar. Você pode me ajudar a escolher?'],
    ['🧭 Monte um roteiro', 'Quero montar um roteiro personalizado.'],
    ['💰 Meu orçamento', 'Me ajude a organizar meu orçamento de viagem.'],
    ['🌴 Compare destinos', 'Compare destinos de praia e natureza para mim.']
  ];

  for (const [label, message] of prompts) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = label;
    btn.style.cssText =
      'border:1px solid #d6b89d;border-radius:16px;background:#fff8ef;padding:6px 9px;font-size:12px;cursor:pointer';

    btn.onclick = () => {
      input.value = message;
      input.focus();
      form.requestSubmit();
    };

    quick.append(btn);
  }

  form.parentNode.insertBefore(quick, form);

  function bubble(kind, txt) {
    const el = document.createElement('p');
    el.className = kind === 'user' ? 'userMsg' : 'bot';
    el.style.whiteSpace = 'pre-line';
    el.textContent = txt;
    chat.append(el);
    chat.scrollTop = chat.scrollHeight;
    return el;
  }

  function quizLink() {
    const a = document.createElement('a');
    a.href = '#quiz';
    a.textContent = '✨ Fazer o Quiz de Viagens';
    a.className = 'biaQuizLink';
    a.style.cssText =
      'display:inline-block;margin:7px 12px;padding:9px 13px;border-radius:12px;background:#b65e2e;color:white;font-weight:700;text-decoration:none';
    chat.append(a);
  }

  async function health() {
    try {
      const response = await fetch(
        API_BASE + '/api/health',
        { cache: 'no-store' }
      );

      const result = await response.json();

      enabled = !!(response.ok && result.ready);

      status.textContent = enabled
        ? '● Bia IA conectada • Conversa avançada'
        : '○ Bia local • IA indisponível no momento';

    } catch (error) {
      enabled = false;
      status.textContent =
        '○ Não foi possível conectar à IA • Bia local disponível';
    }
  }

  health();

  form.onsubmit = async (e) => {
    if (!enabled) {
      if (original) return original.call(form, e);
      return;
    }

    e.preventDefault();

    if (busy) return;

    const question = input.value.trim();
    if (!question) return;

    input.value = '';

    bubble('user', question);

    const pending = bubble('bot', 'Bia está pensando...');

    busy = true;

    const send = form.querySelector('[type="submit"]');
    if (send) send.disabled = true;

    try {
      const d = typeof data !== 'undefined' ? data : {};

      const context = {
        trip: d.trip || {},
        favorites: d.favorites || [],
        tasks: (d.tasks || []).slice(0, 35),
        expenses: (d.expenses || []).slice(0, 40),

        destinations:
          typeof cities !== 'undefined'
            ? cities.map(c => ({
                id: c.id,
                name: c.name,
                state: c.state,
                description: c.desc,
                hotels: c.hotels,
                food: c.food,
                spots: c.spots
              }))
            : []
      };

      const controller = new AbortController();

      const timer = setTimeout(
        () => controller.abort(),
        60000
      );

      let response;

      try {
        response = await fetch(API_BASE + '/api/chat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            message: question,
            history: history.slice(-20),
            context
          }),
          signal: controller.signal
        });
      } finally {
        clearTimeout(timer);
      }

      const result = await response.json();

      if (!response.ok || !result.answer) {
        throw new Error(
          result.error || 'Não foi possível obter uma resposta.'
        );
      }

      pending.textContent = result.answer;

      history.push(
        { role: 'user', content: question },
        { role: 'assistant', content: result.answer }
      );

      if (history.length > 24) {
        history.splice(0, history.length - 24);
      }

      const normalized = question
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');

      if (
        /indecis|confus|em duvida|nao sei (pra|para) onde|qual destino escolher|onde viajar/.test(normalized)
      ) {
        quizLink();
      }

    } catch (error) {
      pending.textContent =
        'Não consegui conectar à IA agora. Verifique sua conexão e tente novamente.';

      status.textContent =
        'Conexão com a IA instável • Bia local disponível';

    } finally {
      busy = false;
      if (send) send.disabled = false;
      chat.scrollTop = chat.scrollHeight;
    }
  };
})();
