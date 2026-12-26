/* Vida em Ordem — Extras: Semana Pronta, Socorro do Dia, bônus do Dinheiro em Ordem e a aba Extras.
   Cada extra é liberado por um código (vem no e-mail da compra). O kit "Todos os extras" libera tudo. */
(function (VO) {
'use strict';
const { $, esc, uid, dkey, addDays, D3, DIAS, toast, modal, closeModal, bar, tabs, save, go } = VO.u;
const V = VO.V, A = VO.A, I = VO.I;
const S = () => VO.u.S;

/* ================= CÓDIGOS ================= */
const H = window.VO_H || {};
const KIT_LINK = 'https://pay.wiapy.com/vBHaN9hx9QD'; // checkout do kit Todos os extras (R$39,90)
const ext = () => { const s = S(); s.ext = s.ext || {}; return s.ext; };
const tem = k => k === 'dinheiro' ? !!S().din : !!ext()[k];
async function hash(c) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('vida-em-ordem:' + c)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
async function liberar(codigo) {
  const c = String(codigo || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); if (!c) return 'Digite o código que chegou no seu e-mail.';
  let h; try { h = await hash(c); } catch (e) { return 'Seu navegador não conseguiu conferir. Tente pelo Chrome.'; }
  const s = S();
  if (h === H.kit) { ext().semana = ext().socorro = 1; s.din = s.din || 'kit'; save(); return ''; }
  if (h === H.pa) { ext().socorro = 1; s.din = s.din || 'kit'; save(); return ''; }
  if (h === H.pb) { ext().semana = ext().socorro = 1; save(); return ''; }
  const k = Object.keys(H).find(x => H[x] === h); if (!k) return 'Esse código não funcionou. Confira se está igual ao do e-mail.';
  ext()[k] = 1; save(); return '';
}
const caixaCodigo = id => `<div class="card ex-cod"><b>Já comprou? Coloque o seu código</b><p class="mut">Ele está no e-mail da sua compra.</p><input class="inp" id="${id}" placeholder="Digite o código" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="20" enterkeyhint="go"><p class="ex-er" id="${id}-e" role="alert"></p><button class="btn pri" data-a="ex-lib" data-i="${id}">Liberar agora</button></div>`;
A['ex-lib'] = async el => { const id = el.dataset.i, er = await liberar($('#' + id).value); if (er) { $('#' + id + '-e').textContent = er; return; } VO.render(); window.scrollTo(0, 0); toast('Liberado! Já está no seu app 💜'); };

/* ================= ABA EXTRAS ================= */
const LISTA = [
  ['semana', '📅', 'Semana Pronta', 'Compromissos, 3 prioridades e um tempo seu, com aviso antes', 'semana-pronta'],
  ['dinheiro', '💰', 'Dinheiro em Ordem', 'Quanto dá pra gastar hoje, caixinhas e sair das dívidas', 'financas'],
  ['socorro', '🆘', 'Socorro do Dia', '10 apertos com o passo a passo na hora', 'socorro']
];
V.extras = () => {
  const todos = LISTA.every(x => tem(x[0]));
  return bar('Extras', 'mais') + `<main class="wrap"><p class="sub" style="margin-top:14px">Áreas a mais pro seu app. As que você já tem ficam liberadas aqui.</p>
  ${LISTA.map(x => `<a class="ex-it ${tem(x[0]) ? 'ok' : ''}" href="#/${x[4]}"><span class="e">${x[1]}</span><span class="tx"><b>${x[2]}</b><small>${x[3]}</small></span><em>${tem(x[0]) ? 'Liberado' : '🔒'}</em></a>`).join('')}
  ${tem('dinheiro') ? `<h2 class="h2">Bônus do Dinheiro em Ordem</h2><a class="fer" href="#/reserva">${I.coin}<span><b>Desafio da Reserva 30 dias</b><small>Um valor pequeno por dia</small></span>${I.chev || ''}</a><a class="fer" href="#/mercado-mes">${I.grid}<span><b>Mercado que cabe no mês</b><small>A compra do mês pelo valor que você tem</small></span>${I.chev || ''}</a><a class="fer" href="#/financas">${I.edit}<span><b>Mensagens prontas pra negociar dívida</b><small>Dentro do Dinheiro em Ordem, aba Dívidas</small></span>${I.chev || ''}</a>` : ''}
  ${todos ? '' : `<div class="card ex-kit"><span class="tg">MAIS VANTAJOSO</span><b>Todos os extras</b><p>Semana Pronta + Dinheiro em Ordem + Socorro do Dia, com todos os bônus.</p><div class="pr"><s>R$72,70</s><strong>R$39,90</strong></div>${KIT_LINK.indexOf('PREENCHER') < 0 ? `<a class="btn pri" href="${KIT_LINK}">Quero todos os extras</a><p class="mut c" style="margin-top:8px">O código chega no seu e-mail depois do pagamento.</p>` : ''}</div>`}
  ${caixaCodigo('ex-c')}</main>` + tabs('mais');
};
VO.extrasEntrada = () => { const n = LISTA.filter(x => tem(x[0])).length; return `<a class="au-entry" href="#/extras"><span class="e">✨</span><span class="tx"><b>Extras</b><small>${n ? n + ' de 3 liberados' : 'Semana Pronta, Dinheiro em Ordem e Socorro do Dia'}</small></span>${I.chev || ''}</a>`; };

const trava = (k, titulo, frase, itens) => bar(titulo, 'extras') + `<main class="wrap"><div class="ex-k"><span>🔒 Área bloqueada</span><h1>${frase}</h1></div><h2 class="h2">O que você libera</h2><ul class="ex-ls">${itens.map(i => `<li>${i}</li>`).join('')}</ul>${caixaCodigo('ex-' + k)}</main>` + tabs('mais');

/* ================= SEMANA PRONTA ================= */
const PAUSAS = ['📖 Ler 10 páginas de um livro', '🛁 Um banho demorado, sem pressa', '🚶 Caminhar 15 minutos', '☕ Um café sem celular', '🎧 Um podcast deitada', '💅 Fazer a unha em casa', '🌿 Não fazer nada. De propósito', '🎵 Ouvir 3 músicas que você ama', '🧘 Alongar o corpo por 10 minutos', '✍️ Escrever o que está na cabeça', '📞 Ligar pra uma amiga', '🌅 Ver o sol da janela', '🍫 Comer algo gostoso devagar', '😴 Um cochilo de 15 minutos', '🎨 Pintar ou desenhar qualquer coisa', '🧴 Cuidar da pele com calma', '📺 Um episódio só seu', '🪴 Cuidar de uma planta', '🧩 Um joguinho sem culpa', '📷 Organizar as fotos do celular', '🧁 Fazer um doce simples', '🛋️ Deitar no sofá com uma manta', '💌 Mandar mensagem pra quem você gosta', '📚 Separar livros que quer ler', '🌙 Dormir 30 minutos mais cedo', '💃 Dançar uma música sozinha', '🧺 Arrumar só a sua gaveta', '🍵 Um chá quente olhando pro nada', '👟 Separar a roupa de caminhada', '🙏 Pensar em 3 coisas boas do dia'];
const sp = () => { const e = ext(); e.sp = e.sp || { setup: false, corridos: [], pri: [], ag: [], ok: {}, voc: {} }; return e.sp; };
const SU = { tab: 'sem', dia: null, step: 0 };
const segunda = () => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return d; };
const ORD = [1, 2, 3, 4, 5, 6, 0];
const dataDe = dw => addDays(segunda(), (dw + 6) % 7);
const fmt = d => d.getDate() + '/' + String(d.getMonth() + 1).padStart(2, '0');
const doDia = dk => { const p = sp(); return p.ag.filter(a => a.d === dk || (a.ano && a.d.slice(5) === dk.slice(5))).sort((a, b) => (a.h || '99').localeCompare(b.h || '99')); };
const passosDia = dw => { const p = sp(), r = []; p.pri.forEach(x => x.p.forEach(s => { if (s.dw === dw) r.push({ pri: x, s }); })); return r; };
const pausaDe = dk => { const n = +dk.replace(/-/g, '') % PAUSAS.length; return sp().voc[dk + 'i'] != null ? PAUSAS[sp().voc[dk + 'i']] : PAUSAS[n]; };

function spSetup() {
  const p = sp();
  if (SU.step === 1) return bar('Semana Pronta', 'extras') + `<main class="wrap"><p class="ex-pq">Pergunta 1 de 3</p><h1 class="h1">Quais dias são mais corridos?</h1><p class="mut">Nesses dias o app coloca menos coisa.</p><div class="chips" style="margin-top:14px">${ORD.map(d => `<button class="chip ${p.corridos.includes(d) ? 'on' : ''}" data-a="sp-cor" data-d="${d}">${DIAS[d]}</button>`).join('')}</div><button class="btn pri" style="margin-top:22px" data-a="sp-st" data-k="2">Continuar</button></main>`;
  if (SU.step === 2) return bar('Semana Pronta', 'extras') + `<main class="wrap"><p class="ex-pq">Pergunta 2 de 3</p><h1 class="h1">O que você já tem marcado?</h1><p class="mut">Médico, reunião, conta, aniversário. Dá pra pular e pôr depois.</p>${agForm()}${p.ag.map(agLinha).join('')}<button class="btn pri" style="margin-top:22px" data-a="sp-st" data-k="3">Continuar</button></main>`;
  if (SU.step === 3) return bar('Semana Pronta', 'extras') + `<main class="wrap"><p class="ex-pq">Pergunta 3 de 3</p><h1 class="h1">O que não pode passar desta semana?</h1><p class="mut">Até 3 coisas. O app divide cada uma em passos pequenos.</p>${[0, 1, 2].map(i => `<input class="inp" style="margin-top:10px" id="sp-p${i}" maxlength="40" placeholder="${['Ex.: entregar o relatório', 'Ex.: fazer a matrícula', 'Ex.: marcar o médico'][i]}" value="${esc((p.pri[i] || {}).t || '')}">`).join('')}<button class="btn pri" style="margin-top:22px" data-a="sp-fim">Montar a minha semana</button></main>`;
  return bar('Semana Pronta', 'extras') + `<main class="wrap"><div class="ex-hero"><span>📅</span><h1>A sua semana inteira pensada em 5 minutos</h1><p>3 perguntas e o app organiza os seus 7 dias: compromissos no lugar, as 3 prioridades em passos pequenos e um tempo seu todo dia.</p></div><button class="btn pri" data-a="sp-st" data-k="1">Começar</button></main>`;
}
A['sp-st'] = el => { SU.step = +el.dataset.k; VO.render(); window.scrollTo(0, 0); };
A['sp-cor'] = el => { const p = sp(), d = +el.dataset.d; p.corridos = p.corridos.includes(d) ? p.corridos.filter(x => x !== d) : p.corridos.concat(d); save(); VO.render(); };
A['sp-fim'] = () => {
  const p = sp(), livres = ORD.filter(d => d !== 0 && !p.corridos.includes(d)), dias = livres.length >= 2 ? livres : [1, 2, 3, 4, 5];
  const novas = [0, 1, 2].map(i => ($('#sp-p' + i).value || '').trim()).filter(Boolean);
  let k = 0;
  p.pri = novas.map((t, i) => { const old = p.pri.find(x => x.t === t); if (old) return old; const d1 = dias[k++ % dias.length], d2 = dias[k++ % dias.length]; return { id: uid(), t, p: [{ id: uid(), t: 'Começar: o primeiro passo', dw: d1 }, { id: uid(), t: 'Terminar e conferir', dw: d2 }] }; });
  p.setup = true; p.sem = dkey(segunda()); save(); SU.step = 0; SU.tab = 'sem'; SU.dia = new Date().getDay(); VO.render(); window.scrollTo(0, 0); toast('Semana pronta! 💜');
};
const agForm = () => `<div class="card" style="margin-top:14px"><input class="inp" id="ag-t" maxlength="40" placeholder="O que é? Ex.: dentista"><div class="row" style="margin-top:8px"><input class="inp" id="ag-d" type="date" value="${dkey()}"><input class="inp" id="ag-h" type="time" style="max-width:120px"></div><label class="ex-ck"><input type="checkbox" id="ag-a"> Repete todo ano (aniversário, IPVA, matrícula)</label><button class="btn sec" style="margin-top:10px" data-a="ag-add">${I.plus} Adicionar</button></div>`;
const agLinha = a => { const [y, m, d] = a.d.split('-'); return `<div class="ex-ln"><span class="dt">${d}/${m}${a.h ? ' · ' + esc(a.h) : ''}${a.ano ? ' · todo ano' : ''}</span><b>${esc(a.t)}</b><button data-a="ag-del" data-id="${a.id}" aria-label="Apagar">✕</button></div>`; };
A['ag-add'] = () => { const t = $('#ag-t').value.trim(), d = $('#ag-d').value; if (!t || !d) { toast('Escreva o que é e a data'); return; } sp().ag.push({ id: uid(), t, d, h: $('#ag-h').value || '', ano: $('#ag-a').checked }); save(); VO.render(); toast('Anotado! O app avisa um dia antes'); };
A['ag-del'] = el => { const p = sp(); p.ag = p.ag.filter(x => x.id !== el.dataset.id); save(); VO.render(); };

function spAbas() { const T = [['sem', '📅', 'Semana'], ['pri', '🎯', 'Prioridades'], ['age', '🔔', 'Agenda'], ['voc', '💜', 'Pra você']]; return `<div class="au-seg ex-seg">${T.map(t => `<button class="${SU.tab === t[0] ? 'on' : ''}" data-a="sp-tab" data-k="${t[0]}"><i>${t[1]}</i>${t[2]}</button>`).join('')}</div>`; }
A['sp-tab'] = el => { SU.tab = el.dataset.k; VO.render(); };
A['sp-dia'] = el => { SU.dia = +el.dataset.d; VO.render(); };
const ck = (on, a, extra) => `<button class="ex-tk ${on ? 'ok' : ''}" data-a="${a}" ${extra}><span class="c">${on ? '✓' : ''}</span>`;
function spSemana() {
  const p = sp(), dw = SU.dia == null ? new Date().getDay() : SU.dia, d = dataDe(dw), dk = dkey(d), amanha = dkey(addDays(new Date(), 1));
  const ag = doDia(dk), ps = passosDia(dw), pausa = pausaDe(dk), aviso = doDia(amanha);
  return `<div class="ex-days">${ORD.map(x => { const dd = dataDe(x); return `<button class="${x === dw ? 'on' : ''} ${p.corridos.includes(x) ? 'cor' : ''}" data-a="sp-dia" data-d="${x}"><small>${D3[x]}</small><b>${dd.getDate()}</b></button>`; }).join('')}</div>
  ${aviso.length && dw === new Date().getDay() ? `<div class="ex-av">🔔 <b>Amanhã:</b> ${aviso.map(a => esc(a.t) + (a.h ? ' às ' + esc(a.h) : '')).join(', ')}</div>` : ''}
  <h2 class="h2">${DIAS[dw]}, ${fmt(d)}${p.corridos.includes(dw) ? ' · dia corrido' : ''}</h2>
  <p class="grp">📌 Compromissos</p>${ag.length ? ag.map(a => ck(p.ok[dk + a.id], 'sp-ok', `data-k="${dk + a.id}"`) + `<span class="t">${a.h ? '<em>' + esc(a.h) + '</em> ' : ''}${esc(a.t)}</span></button>`).join('') : '<p class="mut">Nada marcado. Dia mais leve 💜</p>'}
  <p class="grp">🎯 Prioridade</p>${ps.length ? ps.map(x => ck(x.s.ok, 'sp-ps', `data-p="${x.pri.id}" data-s="${x.s.id}"`) + `<span class="t"><b>${esc(x.pri.t)}</b><br><small>${esc(x.s.t)}</small></span></button>`).join('') : '<p class="mut">Nenhum passo de prioridade hoje.</p>'}
  <p class="grp">💜 Seu tempo · 15 min</p>${ck(p.voc[dk], 'sp-voc', `data-k="${dk}"`)}<span class="t">${pausa}</span></button><button class="ex-mini" data-a="sp-troca" data-k="${dk}">🔄 Outra ideia</button>
  <button class="btn gh" style="margin-top:18px" data-a="sp-dom">📅 Domingo de 5 minutos: revisar a semana</button>`;
}
A['sp-ok'] = el => { const p = sp(), k = el.dataset.k; if (p.ok[k]) delete p.ok[k]; else p.ok[k] = 1; save(); VO.render(); if (p.ok[k]) toast('✓ Feito!'); };
A['sp-ps'] = el => { const x = sp().pri.find(q => q.id === el.dataset.p), s = x && x.p.find(q => q.id === el.dataset.s); if (!s) return; s.ok = !s.ok; save(); VO.render(); if (s.ok) toast(x.p.every(q => q.ok) ? '🎯 Prioridade concluída!' : '✓ Passo feito!'); };
A['sp-voc'] = el => { const p = sp(), k = el.dataset.k; if (p.voc[k]) delete p.voc[k]; else p.voc[k] = 1; save(); VO.render(); if (p.voc[k]) toast('💜 Esse tempo foi seu'); };
A['sp-troca'] = el => { const p = sp(), k = el.dataset.k, i = p.voc[k + 'i'] != null ? p.voc[k + 'i'] : +k.replace(/-/g, '') % PAUSAS.length; p.voc[k + 'i'] = (i + 1) % PAUSAS.length; save(); VO.render(); };
function spPri() {
  const p = sp();
  return `<p class="sub" style="margin:14px 0 4px">O que não pode passar desta semana, em passos pequenos.</p>${p.pri.map(x => { const f = x.p.filter(s => s.ok).length; return `<div class="card ex-pri"><div class="hd"><b>${esc(x.t)}</b><span>${f}/${x.p.length}</span></div><div class="ex-bar"><i style="width:${x.p.length ? f / x.p.length * 100 : 0}%"></i></div>
    ${x.p.map(s => ck(s.ok, 'sp-ps', `data-p="${x.id}" data-s="${s.id}"`) + `<span class="t">${esc(s.t)}<br><small>${DIAS[s.dw]}</small></span></button>`).join('')}
    <div class="row" style="margin-top:8px"><input class="inp" id="ps-${x.id}" maxlength="40" placeholder="Novo passo"><select class="inp" id="pd-${x.id}" style="max-width:110px">${ORD.map(d => `<option value="${d}">${D3[d]}</option>`).join('')}</select><button class="btn sm pri" data-a="ps-add" data-p="${x.id}" aria-label="Adicionar passo">${I.plus}</button></div>
    <button class="ex-mini" data-a="pri-del" data-p="${x.id}">Apagar prioridade</button></div>`; }).join('')}
  ${p.pri.length < 3 ? `<div class="row" style="margin-top:12px"><input class="inp" id="pri-n" maxlength="40" placeholder="Nova prioridade"><button class="btn sm pri" data-a="pri-add" aria-label="Adicionar prioridade">${I.plus}</button></div>` : '<p class="mut" style="margin-top:12px">3 prioridades por semana. Menos é mais.</p>'}`;
}
A['ps-add'] = el => { const id = el.dataset.p, t = $('#ps-' + id).value.trim(); if (!t) return; sp().pri.find(x => x.id === id).p.push({ id: uid(), t, dw: +$('#pd-' + id).value }); save(); VO.render(); };
A['pri-add'] = () => { const t = $('#pri-n').value.trim(); if (!t) return; sp().pri.push({ id: uid(), t, p: [] }); save(); VO.render(); };
A['pri-del'] = el => { if (!el.dataset.c) { el.dataset.c = 1; el.textContent = 'Toque de novo pra apagar'; return; } const p = sp(); p.pri = p.pri.filter(x => x.id !== el.dataset.p); save(); VO.render(); };
function spAgenda() {
  const p = sp(), hj = dkey(), prox = p.ag.filter(a => a.ano || a.d >= hj).sort((a, b) => (a.ano ? hj.slice(0, 4) + a.d.slice(4) : a.d).localeCompare(b.ano ? hj.slice(0, 4) + b.d.slice(4) : b.d));
  return `<p class="sub" style="margin:14px 0 4px">Tudo no dia certo. Na véspera, aparece um aviso na sua semana.</p>${agForm()}<p class="grp">Próximos</p>${prox.length ? prox.map(agLinha).join('') : '<p class="mut">Nada por enquanto.</p>'}
  <div class="card ex-bn"><span class="tg">BÔNUS</span><b>🎂 Datas do ano no lugar</b><p>Aniversários, IPVA, matrícula, revisão do carro: marque "Repete todo ano" e nunca mais esqueça.</p></div>`;
}
function spVoc() {
  return `<p class="sub" style="margin:14px 0 4px">15 minutos seus todo dia. Escolha uma ideia ou siga a do dia.</p><div class="card ex-bn"><span class="tg">BÔNUS</span><b>💜 30 pausas de 15 minutos</b><p>Toque numa ideia pra colocar no seu tempo de hoje.</p></div>${PAUSAS.map((x, i) => `<button class="ex-pausa" data-a="sp-usa" data-i="${i}">${x}</button>`).join('')}`;
}
A['sp-usa'] = el => { sp().voc[dkey() + 'i'] = +el.dataset.i; save(); SU.tab = 'sem'; SU.dia = new Date().getDay(); VO.render(); window.scrollTo(0, 0); toast('Colocado no seu tempo de hoje 💜'); };
const EMERG = [['1. Respira e lista tudo', 'Escreve tudo o que tem pra essa semana, sem ordem. 2 minutos.'], ['2. Marca o que não pode passar', 'Só o que tem prazo ou consequência de verdade. No máximo 3.'], ['3. Corta sem dó', 'O que não é prazo nem saúde vai pra semana que vem. Faxina pesada, arrumação, curso: tudo pode esperar.'], ['4. Pede ajuda em 1 coisa', 'Escolhe uma tarefa e passa pra alguém: marido, filho, mãe, amiga. Uma só já alivia.'], ['5. Simplifica a comida', 'Semana apertada é semana de ovo, macarrão, congelado e lanche. Vale.'], ['6. Protege o sono', 'Dormir mal deixa a semana mais pesada. Corta tela 30 min antes de deitar.'], ['7. Revê no meio da semana', 'Na quarta, olha o que ficou e reorganiza. Sem culpa: feito é melhor que perfeito.']];
A['sp-dom'] = () => modal(`<h3>📅 Domingo de 5 minutos</h3><p class="mut">Revise a semana que passou e prepare a próxima.</p>${['Olhe o que ficou sem fazer e decida: passa pra frente ou deixa ir', 'Confira os compromissos da semana que vem na Agenda', 'Escolha as 3 prioridades da semana', 'Separe um tempo seu em cada dia', 'Pronto. A semana está pensada 💜'].map((t, i) => `<p class="ex-st"><em>${i + 1}</em>${t}</p>`).join('')}<button class="btn pri" style="margin-top:14px" data-a="sp-novas">Escolher as prioridades agora</button><button class="btn gh" style="margin-top:8px" data-a="sp-emerg">📋 Semana apertada? Plano de emergência</button>`);
A['sp-novas'] = () => { closeModal(); SU.step = 3; sp().setup = false; save(); VO.render(); window.scrollTo(0, 0); };
A['sp-emerg'] = () => modal(`<h3>📋 Semana apertada: plano de emergência</h3>${EMERG.map(e => `<div class="ex-x"><b>${e[0]}</b><p>${e[1]}</p></div>`).join('')}<button class="btn pri" style="margin-top:12px" data-a="fechar">Entendi</button>`);
V['semana-pronta'] = () => {
  if (!tem('semana')) return trava('semana', 'Semana Pronta', 'Chega de viver apagando incêndio', ['Compromissos no dia certo, com aviso na véspera', '3 prioridades da semana, em passos pequenos', '15 minutos seus guardados todo dia', 'Domingo de 5 minutos pra pensar a semana', 'Bônus: plano de emergência, datas do ano e 30 pausas']);
  const p = sp(); if (!p.setup) return spSetup();
  const body = SU.tab === 'pri' ? spPri() : SU.tab === 'age' ? spAgenda() : SU.tab === 'voc' ? spVoc() : spSemana();
  return bar('Semana Pronta', 'extras') + `<main class="wrap"><p class="hi" style="margin-top:12px">Semana de ${fmt(segunda())} a ${fmt(addDays(segunda(), 6))}</p>${spAbas()}${body}</main>` + tabs('mais');
};

/* ================= SOCORRO DO DIA ================= */
const AP = [
  ['⏰', 'Acordei atrasada', ['Banho rápido, roupa, café em pé. 10 minutos.', 'Corta de hoje: faxina, mercado e o que não tem prazo.', 'Faz só 3 coisas: o compromisso que não pode faltar, uma refeição simples e a louça antes de dormir.', 'O resto não é pra hoje. Tá tudo bem 💜']],
  ['😩', 'Tô sem força', ['Comida: ovo mexido com arroz ou um lanche. Vale.', 'Casa: só a louça do dia, 10 minutos.', 'Você: 15 minutos deitada, sem celular.', 'Amanhã a rotina volta. Descansar também é cuidar do dia.']],
  ['🍳', 'Não sei o que fazer de janta', ['Abre a geladeira e o armário: o que tem de proteína? (ovo, frango, carne, atum)', 'Junta com uma base: arroz, macarrão ou pão.', 'Um legume ou tomate, se tiver.', 'Uma panela só: refoga tudo junto com sal e alho. Em 20 minutos está pronto.']],
  ['🚪', 'Chegou visita', ['Sala (5 min): o que está fora do lugar vai num cesto, e o cesto vai pro quarto.', 'Banheiro (5 min): pia, espelho e vaso. Toalha limpa.', 'Cozinha (5 min): louça de molho numa bacia, pano na bancada.', 'Abre as janelas. Pronto.']],
  ['🌪️', 'A casa virou um caos', ['Lixo (3 min): um saco, passa pela casa toda.', 'Louça (7 min): lava ou deixa de molho.', 'Superfícies (5 min): mesa e bancada livres.', 'Chão (5 min): o que está no chão volta pro lugar. Em 20 minutos a casa respira.']],
  ['💼', 'Dia de trabalho pesado', ['Manhã: cama arrumada, 2 minutos.', 'Janta: marmita congelada, ovo ou lanche. Sem culpa.', 'Noite: só a louça, 10 minutos.', 'O que era de hoje vai pro fim de semana.']],
  ['🧠', 'Cabeça cheia', ['Escreve tudo o que está na cabeça, sem ordem, por 3 minutos.', 'Marca só 3 coisas que são de HOJE.', 'O resto vai pra semana, com dia marcado.', 'Uma coisa por vez. Quando sai da cabeça, a ansiedade baixa.']],
  ['💸', 'Gastei demais', ['Anota quanto sobrou e quantos dias faltam pro mês acabar.', 'Divide um pelo outro: esse é o seu limite por dia.', 'Corta lanche fora e delivery até o fim do mês.', 'Mercado só com lista. O mês ainda fecha.']],
  ['🛒', 'Geladeira vazia', ['Arroz + feijão + ovo = prato feito.', 'Macarrão + alho + óleo = alho e óleo em 15 minutos.', 'Farinha + ovo + leite = panqueca, doce ou salgada.', 'Amanhã, faz a lista antes de ir ao mercado.']],
  ['🧽', 'Mancha difícil', ['Age rápido: água fria por trás do tecido, nunca quente.', 'Detergente neutro em cima, esfrega leve com os dedos.', 'Deixa 10 minutos e lava normal.', 'Não passa ferro antes de a mancha sair, senão ela fixa. Veja o Guia anti-mancha.']]
];
const P100 = [
['Esqueci de descongelar a carne','Coloque o pacote fechado numa bacia com água fria e troque a água a cada 30 minutos. Ou use o micro-ondas na função descongelar e cozinhe logo depois.'],
['Queimei o arroz','Tire a parte de cima sem raspar o fundo, passe pra outra panela e coloque meia cebola por cima por 5 minutos pra tirar o cheiro.'],
['A comida ficou salgada','Junte mais do ingrediente sem sal (arroz, batata, água ou caldo sem sal) ou sirva com algo neutro, como arroz branco.'],
['O feijão não amolece','Água fervente aos poucos, nunca fria, e mais tempo de panela. Sal só no final.'],
['Não tenho tempo de cozinhar a semana','Num dia, faça uma panela grande de arroz, feijão e uma proteína. Divida em potes e congele.'],
['O pão endureceu','Borrife água, embrulhe em papel-alumínio e leve ao forno por 5 minutos. Ou vire torrada.'],
['Sobrou arroz de ontem','Vira bolinho de arroz, arroz de forno ou arroz frito com ovo e legume.'],
['Sobrou frango','Desfie e use em sanduíche, torta de liquidificador, escondidinho ou macarrão.'],
['Banana passando do ponto','Congele em rodelas pra vitamina ou faça bolo de banana de liquidificador.'],
['A geladeira está com cheiro ruim','Tire o que venceu, limpe com água e bicarbonato e deixe um potinho aberto de bicarbonato lá dentro.'],
['O ralo da pia entupiu','Meio copo de bicarbonato, depois um copo de vinagre. Espere 15 minutos e jogue água fervendo.'],
['O vaso está com mancha amarela','Bicarbonato no fundo, vinagre por cima, deixe a noite toda e escove de manhã.'],
['O box está embaçado de gordura','Vinagre com detergente numa borrifadeira. Borrife, deixe 10 minutos e passe o rodo.'],
['O espelho fica manchado','Pano de microfibra levemente úmido e depois um pano seco. Evite produto demais.'],
['O chão fica pegajoso','Você está usando produto demais. Use menos e passe um pano só com água depois.'],
['Cheiro de mofo no armário','Tire tudo, limpe com vinagre, deixe aberto secando e coloque um saquinho de giz ou sílica.'],
['A roupa ficou com cheiro de guardada','Lave de novo com meio copo de vinagre no amaciante e seque ao sol.'],
['A roupa branca está encardida','Deixe de molho em água morna com bicarbonato e sabão por 1 hora antes de lavar.'],
['A roupa encolheu','Molho em água morna com condicionador de cabelo por 30 minutos, depois estique com cuidado e seque na horizontal.'],
['O tênis está fedendo','Bicarbonato dentro e deixe a noite toda. De manhã, tire o pó.'],
['A casa toda está bagunçada','Comece pelo lixo, depois a louça, depois as superfícies. 20 minutos e a casa respira.'],
['Não sei por onde começar a arrumar','Um cômodo só, o mais usado. Um timer de 15 minutos. Quando tocar, para.'],
['Tenho preguiça de limpar','Põe uma música e faz só até ela acabar. Começar é a parte mais difícil.'],
['Ninguém em casa ajuda','Escolha uma tarefa por pessoa, fixa, e cole na geladeira. Uma só por pessoa já muda.'],
['A pilha de roupa pra dobrar não acaba','Dobre direto da máquina ou do varal pro armário. Não deixe acumular na cadeira.'],
['A louça acumula','Lave na hora de cada refeição, mesmo que pouca. Louça seca grudada demora o dobro.'],
['O lixo transborda','Coloque um lembrete no celular pro dia de tirar. Saco sempre de reserva no fundo da lixeira.'],
['A sala vive cheia de coisa','Um cesto na sala: tudo que não é dali vai pro cesto, e o cesto é esvaziado à noite.'],
['O quarto está um caos','Primeiro a cama. Com a cama feita, o quarto já parece 50% arrumado.'],
['O armário não fecha','Tire tudo que não usou no último ano. Doe sem pensar duas vezes.'],
['Acordei e já estou cansada','Água, luz do sol e 5 minutos de alongamento antes do celular.'],
['Durmo mal e o dia não rende','Corte tela 30 minutos antes de deitar e tente deitar no mesmo horário todo dia.'],
['Estou sem paciência com todo mundo','Saia 5 minutos sozinha. Respire fundo 10 vezes. Volte depois.'],
['Estou ansiosa com tudo','Escreva tudo que preocupa. Separe o que dá pra resolver hoje do que não dá.'],
['Chorei do nada','Seu corpo está pedindo pausa. Se isso acontece sempre, vale conversar com um profissional de saúde.'],
['Não tenho tempo pra mim','Marque 15 minutos na agenda como se fosse um compromisso. Ninguém mexe.'],
['Me sinto culpada por descansar','Descanso faz parte da rotina, não é prêmio. Quem descansa rende mais.'],
['Procrastinei o dia inteiro','Escolha a menor tarefa possível e faça agora, por 5 minutos. O resto vem.'],
['Tenho uma tarefa enorme','Divida em passos de 10 minutos. Faça só o primeiro hoje.'],
['Esqueço tudo','Anote na hora em que lembrar. Um lugar só: o app.'],
['Esqueci um aniversário','Mande mensagem hoje, com carinho, sem desculpa longa. Ninguém se importa com a data, e sim com o gesto.'],
['Esqueci de pagar uma conta','Pague hoje mesmo pelo app do banco. Ligue e pergunte se dá pra tirar a multa.'],
['O dinheiro acabou antes do mês','Anote o que falta pagar, corte tudo que não é essencial e use o que tem em casa até o fim do mês.'],
['Gasto demais com delivery','Deixe 3 refeições congeladas sempre. Quando bater a vontade, a comida já está pronta.'],
['Gasto demais no mercado','Vá com lista, sem fome e sem criança. Leve só o dinheiro da lista.'],
['Não sei quanto gasto por mês','Durante 1 mês, anote todo gasto no Dinheiro em Ordem. No fim, você vai saber.'],
['Quero começar a guardar dinheiro','Comece pequeno: R$ 5 por dia. O importante é o hábito, não o valor.'],
['O cartão está estourado','Pare de usar o cartão este mês. Ligue no banco e pergunte a menor taxa pra parcelar a fatura.'],
['Tenho muitas dívidas','Liste todas. Pague primeiro a de juro mais alto e negocie as outras.'],
['Me pediram dinheiro emprestado','Só empreste o que você aceitaria perder. Dizer não também é cuidado.'],
['Visita chega em 1 hora','Sala, banheiro e cozinha, nessa ordem, 15 minutos cada. Depois um banho pra você.'],
['Vou receber gente pra jantar','Um prato só, que vai ao forno: lasanha, frango assado ou escondidinho. Sobremesa comprada vale.'],
['Esqueci que tinha reunião','Entre como está, peça desculpas uma vez e foque no que importa. Ninguém lembra do atraso depois.'],
['Tenho prova ou entrega amanhã','Desligue as notificações, faça blocos de 25 minutos com 5 de pausa e durma pelo menos 6 horas.'],
['Me atrasei de novo','Prepare tudo na noite anterior: roupa, bolsa e café. Coloque o despertador 15 minutos antes.'],
['O ônibus atrasou','Avise logo quem espera você. Use o tempo pra ouvir algo bom ou planejar o dia.'],
['Perdi a chave','Refaça o caminho na cabeça. Olhe bolsos, bolsa e o lugar onde você deixa a bolsa ao chegar.'],
['Acabou o gás','Peça logo. Enquanto não chega: lanche, sanduíche quente na frigideira elétrica ou micro-ondas.'],
['Acabou a água','Use o que tem só pro essencial: beber, cozinhar e higiene. Louça e roupa esperam.'],
['Faltou luz','Desligue os aparelhos da tomada, guarde a geladeira fechada e use lanterna do celular com economia.'],
['O filho está doente','Só o essencial: remédio, comida leve e descanso. Se tiver febre alta ou piorar, procure o médico.'],
['Eu estou doente','Hoje você é a prioridade. Peça ajuda, coma algo leve e descanse. A casa espera.'],
['Estou com dor de cabeça','Água, comida e um lugar escuro por 20 minutos. Se for forte ou frequente, procure um médico.'],
['Pulei o almoço','Coma algo agora, mesmo pequeno: fruta, pão ou iogurte. Fome deixa tudo pior.'],
['Não bebo água','Deixe uma garrafa à vista e beba um copo a cada vez que for ao banheiro.'],
['Quero começar a me exercitar','Comece com 10 minutos de caminhada, 3 vezes por semana. Só isso no primeiro mês.'],
['Não tenho roupa pra amanhã','Separe agora, antes de dormir. De manhã você não decide nada.'],
['A roupa favorita rasgou','Costure um pontinho se for pequeno. Se não der, lembre que roupa se substitui.'],
['Manchei a roupa de trabalho','Água fria, detergente neutro e deixe 10 minutos. Não use água quente.'],
['O cabelo está péssimo','Coque alto ou rabo de cavalo baixo bem feito. Ninguém percebe.'],
['Não tenho tempo pra cuidar de mim','5 minutos de manhã: hidratante, protetor e um batom. Já muda o dia.'],
['Briguei com alguém','Espere a raiva passar antes de responder. Converse quando estiver calma.'],
['Me sinto sozinha','Mande mensagem pra uma pessoa agora. Uma só. Às vezes um "oi" muda o dia.'],
['Falei não e me sinto mal','Dizer não pra um pedido é dizer sim pra você. Tudo bem.'],
['Tenho coisas demais pra lembrar','Tire da cabeça e coloque na agenda do app. Cabeça é pra pensar, não pra guardar lista.'],
['A semana começou mal','Recomece agora. Não precisa esperar segunda-feira.'],
['Não fiz nada do que planejei','Escolha 1 coisa pra amanhã. Só uma. E faça logo cedo.'],
['Tenho vergonha da minha casa','Toda casa real tem bagunça. Comece por 1 canto e celebre o canto arrumado.'],
['O fim de semana passou e não descansei','Marque no próximo um bloco de 2 horas sem tarefa nenhuma. Proteja esse tempo.'],
['Tenho festa e não sei o que levar','Algo simples e bonito: salada de frutas, brigadeiro de colher ou uma bebida.'],
['Preciso de um presente barato','Algo feito por você ou um bilhete escrito à mão com um chocolate. Vale mais que caro.'],
['Vou viajar e não sei o que levar','Lista: documentos, remédios, carregador, 1 roupa por dia mais 1 de reserva.'],
['Mudei de casa e está tudo nas caixas','Abra primeiro: cozinha básica, banho e cama. O resto, uma caixa por dia.'],
['O pet fez sujeira','Papel pra tirar o grosso, água com vinagre pra tirar o cheiro e seque bem.'],
['Formiga na cozinha','Limpe o caminho com vinagre e não deixe nada doce aberto.'],
['Barata em casa','Limpe restos de comida, tampe ralos à noite e use isca em gel nos cantos.'],
['Mosquito à noite','Feche janelas no fim da tarde, use repelente e tela na janela do quarto.'],
['O celular está sem espaço','Apague vídeos repetidos e limpe o WhatsApp: armazenamento, mídia grande.'],
['O celular toma meu tempo','Tire as notificações de redes sociais. Você abre quando quiser, não quando ele chama.'],
['Recebi muitas mensagens e não respondi','Responda as 3 mais importantes agora. As outras, uma por dia, sem culpa.'],
['Tenho muitos e-mails','Apague propaganda sem abrir. Responda o que leva menos de 2 minutos.'],
['Não consigo acordar cedo','Durma 15 minutos mais cedo por semana até chegar no horário que quer.'],
['A noite passa rápido demais','Defina um horário pra parar tudo e começar a desacelerar. E respeite.'],
['Quero organizar a semana','Domingo de 5 minutos: compromissos, 3 prioridades e um tempo seu por dia.'],
['O dia desandou inteiro','Escolha 3 coisas que salvam o dia: comer, o que tem prazo e dormir. O resto é bônus.'],
['Acho que não vou dar conta','Você não precisa dar conta de tudo. Só do que importa hoje.'],
['Estou cansada de tudo','Se o cansaço não passa há semanas, converse com um médico. E peça ajuda pra alguém de confiança.'],
['Quero mudar de vida','Mude uma coisa pequena por semana. Em 3 meses são 12 mudanças.'],
['Hoje foi um dia ruim','Amanhã é outro dia. Você fez o que deu, e isso já é muito 💜']];
const MANCHAS = [['Café','Água fria por trás, detergente neutro, 10 min e lava.'],['Gordura','Talco ou amido por cima por 30 min, tira o pó e lava com detergente.'],['Batom','Algodão com álcool ou demaquilante, sem esfregar, de fora pra dentro.'],['Base de maquiagem','Detergente neutro direto, esfrega leve e lava.'],['Vinho','Sal por cima na hora, depois água com gás e lava.'],['Suco de uva','Água fria e vinagre branco, deixa 15 min e lava.'],['Molho de tomate','Água fria por trás, detergente e lava. Sol ajuda a clarear.'],['Chocolate','Raspa o excesso, água fria e sabão neutro.'],['Caneta','Álcool num algodão, batendo de leve, e lava.'],['Sangue','Só água FRIA e sabão. Água quente fixa a mancha.'],['Suor no branco','Bicarbonato com água formando pasta, 30 min e lava.'],['Desodorante','Vinagre branco na área, 15 min e lava.'],['Mofo na roupa','Molho em água com vinagre por 1 hora e lava. Seque ao sol.'],['Ferrugem','Suco de limão com sal, ao sol por 1 hora, e lava.'],['Grama','Álcool ou vinagre na mancha, esfrega e lava.'],['Lama','Deixa secar, escova o excesso e lava com sabão.'],['Chiclete','Gelo por cima até endurecer e raspa com cuidado.'],['Cera de vela','Gelo, raspa, depois papel toalha por cima e ferro morno.'],['Esmalte','Removedor sem acetona em tecido delicado, com algodão.'],['Tinta guache','Água fria corrente por trás até sair, depois sabão.'],['Iogurte','Água fria e detergente, lava em seguida.'],['Leite','Água fria primeiro, depois lava normal.'],['Óleo de cozinha','Detergente de louça puro, 10 min e lava.'],['Manteiga','Talco por cima, tira o pó e detergente.'],['Mostarda','Vinagre branco e detergente, esfrega e lava.'],['Ketchup','Água fria por trás e detergente.'],['Açaí','Água fria na hora, vinagre e lava. Não deixe secar.'],['Refrigerante','Água fria e um pouco de vinagre, lava em seguida.'],['Cerveja','Água fria e vinagre branco, lava normal.'],['Xixi no colchão','Seca com toalha, bicarbonato por cima por 8 horas e aspira.'],['Vômito','Tira o grosso, bicarbonato pra cheiro, depois água com vinagre.'],['Fralda vazou','Água fria e sabão neutro, deixe de molho 30 min.'],['Protetor solar','Detergente de louça direto e lava. Evite sol antes.'],['Hidratante','Talco, depois detergente neutro.'],['Tinta de cabelo','Álcool ou removedor na hora, batendo de leve.'],['Cola branca','Água morna e esfrega até desfazer.'],['Massinha','Deixa secar, raspa e lava com sabão.'],['Giz de cera','Papel toalha por cima e ferro morno, troque o papel.'],['Amarelado de guardado','Molho em água morna com bicarbonato e sabão por 1 hora.'],['Encardido da gola','Shampoo na gola, esfrega com escova e lava.']];
const JANTAS = [['Arroz de forno de frigideira','Arroz de ontem, 2 ovos, tomate, queijo. Tudo na frigideira, tampado, 10 min.'],['Macarrão alho e óleo','Macarrão, alho, óleo, sal. 15 min.'],['Frango com legumes na panela','Frango em cubos, batata, cenoura, cebola. Refoga e tampa, 20 min.'],['Omelete recheada','3 ovos, tomate, queijo, orégano. 8 min.'],['Arroz carreteiro rápido','Carne moída ou sobra de carne, arroz cru, cebola, água. 20 min.'],['Sopa de legumes','Batata, cenoura, abobrinha, macarrão de sopa. 20 min.'],['Caldo de feijão','Feijão pronto batido com alho refogado. 10 min.'],['Macarrão com atum','Macarrão, atum, tomate, cebola. Cozinha o macarrão no molho. 15 min.'],['Escondidinho de panela','Purê de batata por cima de carne moída refogada. 20 min.'],['Risoto de frango simples','Arroz, frango desfiado, caldo, queijo. Mexendo, 20 min.'],['Strogonoff rápido','Frango em tiras, creme de leite, ketchup e mostarda. 15 min.'],['Panqueca de frigideira','Massa de liquidificador com recheio de sobra. 15 min.'],['Cuscuz recheado','Flocão, água, sal, e o que tiver: ovo, queijo, carne. 10 min.'],['Tapioca recheada','Goma, queijo e presunto ou frango. 5 min.'],['Macarrão com salsicha','Macarrão cozido no molho de tomate com salsicha. 15 min.'],['Carne moída com batata','Carne moída, batata em cubos, cebola e água. 20 min.'],['Feijão tropeiro rápido','Feijão pronto, farinha, ovo, cebola, couve. 15 min.'],['Ovo cozido no molho','Molho de tomate e ovos quebrados por cima, tampado. 10 min.'],['Arroz com brócolis e frango','Arroz, frango em cubos e brócolis, tudo junto. 20 min.'],['Polenta mole com molho','Fubá, água, sal e molho de carne moída. 15 min.'],['Lentilha com arroz','Lentilha e arroz juntos, com cebola. 25 min.'],['Peixe na panela','Filé de peixe, tomate, cebola, pimentão. Tampado, 15 min.'],['Purê com ovo frito','Batata cozida amassada e ovo na mesma panela depois. 20 min.'],['Macarrão de frigideira','Macarrão cru, água, molho e queijo na frigideira, mexendo. 15 min.'],['Abobrinha recheada de panela','Abobrinha com carne moída e queijo, tampada. 15 min.'],['Arroz com linguiça','Linguiça em rodelas, arroz cru e água. 20 min.'],['Sopa de macarrão com frango','Caldo, frango desfiado e macarrãozinho. 15 min.'],['Mexidão','Arroz, feijão, ovo e o que sobrou, tudo mexido. 10 min.'],['Frango ao molho de tomate','Frango, molho de tomate e cebola. 20 min.'],['Batata recheada de panela','Batata em rodelas, carne moída e queijo, tampado. 20 min.']];
const SO = { i: null, bn: '', q: '' };
V.socorro = () => {
  if (!tem('socorro')) return trava('socorro', 'Socorro do Dia', 'O dia desandou? Resolvido em 30 segundos', ['10 apertos com o passo a passo na hora', 'Bônus: 100 apertos com resposta pronta', 'Bônus: guia anti-mancha com 40 manchas', 'Bônus: 30 jantas de 1 panela']);
  if (SO.bn) return soBonus();
  const a = SO.i != null ? AP[SO.i] : null;
  return bar('Socorro do Dia', 'extras') + `<main class="wrap"><p class="sub" style="margin-top:14px">Qual é o aperto agora? Toque e siga o passo a passo.</p>
  <div class="ex-ap">${AP.map((x, i) => `<button class="${SO.i === i ? 'on' : ''}" data-a="so-ap" data-i="${i}"><span>${x[0]}</span>${x[1]}</button>`).join('')}</div>
  ${a ? `<div class="card ex-res" id="so-res"><b>${a[0]} ${a[1]}</b>${a[2].map((t, k) => `<p class="ex-st"><em>${k + 1}</em>${esc(t)}</p>`).join('')}</div>` : ''}
  <h2 class="h2">Bônus</h2>
  <button class="fer ex-fb" data-a="so-bn" data-k="p100">⚡<span><b>100 apertos com resposta pronta</b><small>Procure o seu aperto</small></span></button>
  <button class="fer ex-fb" data-a="so-bn" data-k="manchas">🧽<span><b>Guia anti-mancha</b><small>40 manchas e como tirar cada uma</small></span></button>
  <button class="fer ex-fb" data-a="so-bn" data-k="jantas">🍲<span><b>30 jantas de 1 panela</b><small>Com o que tem em casa</small></span></button></main>` + tabs('mais');
};
A['so-ap'] = el => { SO.i = +el.dataset.i; VO.render(); const r = $('#so-res'); if (r) r.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
A['so-bn'] = el => { SO.bn = el.dataset.k; SO.q = ''; VO.render(); window.scrollTo(0, 0); };
A['so-volta'] = () => { SO.bn = ''; VO.render(); window.scrollTo(0, 0); };
function soBonus() {
  const L = SO.bn === 'p100' ? P100 : SO.bn === 'manchas' ? MANCHAS : JANTAS, tt = SO.bn === 'p100' ? '100 apertos' : SO.bn === 'manchas' ? 'Guia anti-mancha' : '30 jantas de 1 panela';
  const q = SO.q.toLowerCase(), f = q ? L.filter(x => (x[0] + ' ' + x[1]).toLowerCase().includes(q)) : L;
  return bar(tt, 'socorro') + `<main class="wrap"><button class="ex-mini" data-a="so-volta" style="margin-top:10px">← Voltar pro Socorro</button><input class="inp" style="margin-top:10px" data-c="so-q" value="${esc(SO.q)}" placeholder="Procurar…"><p class="mut" style="margin-top:6px">${f.length} de ${L.length}</p>${f.map(x => `<div class="ex-x"><b>${esc(x[0])}</b><p>${esc(x[1])}</p></div>`).join('')}</main>` + tabs('mais');
}
VO.CH['so-q'] = el => { SO.q = el.value; VO.render(); };

/* ================= BÔNUS DO DINHEIRO EM ORDEM ================= */
const rs = () => { const e = ext(); e.rs = e.rs || { base: 2, ok: {} }; return e.rs; };
V.reserva = () => {
  if (!tem('dinheiro')) return bar('Desafio da Reserva 30 dias', 'extras') + `<main class="wrap"><div class="ex-k"><span>🔒 Área bloqueada</span><h1>Bônus do Dinheiro em Ordem</h1></div><a class="btn pri" href="#/financas">Liberar o Dinheiro em Ordem</a></main>` + tabs('mais');
  const r = rs(), tot = Array.from({ length: 30 }, (_, i) => r.base * (i + 1)).reduce((a, b) => a + b, 0), feito = Object.keys(r.ok).reduce((a, k) => a + r.base * (+k + 1), 0);
  return bar('Desafio da Reserva 30 dias', 'extras') + `<main class="wrap"><p class="sub" style="margin-top:14px">Todo dia você guarda um valor pequeno, que cresce um pouquinho. Marque o dia quando guardar.</p>
  <label class="f" style="margin-top:12px;display:block;font-weight:700">Começar com quanto por dia?</label><div class="chips">${[1, 2, 5].map(v => `<button class="chip ${r.base === v ? 'on' : ''}" data-a="rs-b" data-v="${v}">R$ ${v}</button>`).join('')}</div>
  <div class="card ex-rs"><small>VOCÊ JÁ GUARDOU</small><b>R$ ${feito.toLocaleString('pt-BR')}</b><span>de R$ ${tot.toLocaleString('pt-BR')} em 30 dias</span><div class="ex-bar"><i style="width:${feito / tot * 100}%"></i></div></div>
  <div class="ex-grid">${Array.from({ length: 30 }, (_, i) => `<button class="${r.ok[i] ? 'ok' : ''}" data-a="rs-d" data-i="${i}"><small>Dia ${i + 1}</small><b>R$ ${r.base * (i + 1)}</b></button>`).join('')}</div></main>` + tabs('mais');
};
A['rs-b'] = el => { const r = rs(); if (Object.keys(r.ok).length && !el.dataset.c) { el.dataset.c = 1; toast('Toque de novo: isso zera o desafio'); return; } r.base = +el.dataset.v; r.ok = {}; save(); VO.render(); };
A['rs-d'] = el => { const r = rs(), i = el.dataset.i; if (r.ok[i]) delete r.ok[i]; else r.ok[i] = 1; save(); VO.render(); if (r.ok[i]) toast('🐷 Guardado!'); };
const MERC = [['1. Comece pelo valor, não pela lista', 'Decida quanto pode gastar no mês e divida por 4. Esse é o limite de cada semana.'], ['2. Olhe o que já tem', 'Antes de sair, confira armário, geladeira e freezer. Monte o cardápio com o que já tem primeiro.'], ['3. Lista em 3 partes', 'Básico (arroz, feijão, óleo, café), proteína e o resto. O básico entra primeiro, o resto só se sobrar.'], ['4. Proteína mais barata', 'Ovo, frango inteiro, sobrecoxa, carne moída de segunda e sardinha rendem mais pelo preço.'], ['5. Marca própria', 'Arroz, feijão, açúcar, farinha e produtos de limpeza de marca própria custam menos e funcionam igual.'], ['6. Preço por quilo', 'Olhe a etiqueta pequena com o preço por quilo ou por litro. É ela que mostra o mais barato de verdade.'], ['7. Fruta e legume da época', 'O que está na época é mais barato e mais gostoso. Compre na feira no fim do horário.'], ['8. Calculadora no carrinho', 'Some enquanto coloca no carrinho. Chegou no limite, para.'], ['9. Sem fome e sem pressa', 'Quem vai com fome compra mais. Vá depois de comer.'], ['10. Anote no Dinheiro em Ordem', 'Anote o gasto do mercado na hora. No fim do mês você vê se coube.']];
V['mercado-mes'] = () => !tem('dinheiro') ? V.reserva() : bar('Mercado que cabe no mês', 'extras') + `<main class="wrap"><p class="sub" style="margin-top:14px">Como montar a compra do mês pelo valor que você tem, sem passar do limite no caixa.</p>${MERC.map(m => `<div class="ex-x"><b>${m[0]}</b><p>${m[1]}</p></div>`).join('')}</main>` + tabs('mais');
})(window.VO);
