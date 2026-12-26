/* Vida em Ordem — visual novo: ícones, Hoje, resumo da semana, sequência, cronômetro, cores e cópia de segurança */
(function (VO) {
'use strict';
const { $, esc, dkey, addDays, hm, nowMin, DIAS, D3, toast, modal, closeModal, bar, tabs, save } = VO.u;
const V = VO.V, A = VO.A, I = VO.I, X = VO.x;
const S = () => VO.u.S;
const s = d => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
Object.assign(I, {
  pote: s('<path d="M4 9h16l-1.200 8.200A3 3 0 0 1 15.800 20H8.200a3 3 0 0 1-3-2.800L4 9ZM3 6h18v3H3z"/>'),
  lista: s('<path d="M9 6.500h11M9 12h11M9 17.500h7M4.500 6.500h.01M4.500 12h.01M4.500 17.500h.01"/>'),
  cesta: s('<path d="M4 10h16l-1.500 8a2.500 2.500 0 0 1-2.500 2H8a2.500 2.500 0 0 1-2.500-2L4 10ZM8 10l3-6M16 10l-3-6"/>'),
  panela: s('<path d="M5 10h14v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-6ZM2.500 12H5M19 12h2.500M9 6.500c0-1.500 1-1.500 1-3M14 6.500c0-1.500 1-1.500 1-3"/>'),
  conta: s('<path d="M6 3.500h12v17l-3-1.800-3 1.800-3-1.800-3 1.800v-17ZM9.500 8.500h5M9.500 12.500h5"/>'),
  band: s('<path d="M6 21V4M6 5c5-3 7 3 12 0v9c-5 3-7-3-12 0"/>'),
  imp: s('<path d="M7 9V4h10v5M7 17H4v-7h16v7h-3M7 14h10v6H7z"/>'),
  aj: s('<path d="M4 7h9M18 7h2M4 17h2M11 17h9"/><circle cx="15.500" cy="7" r="2.500"/><circle cx="8.500" cy="17" r="2.500"/>'),
  casa: s('<path d="m4 11 8-7 8 7v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7ZM10 20v-5h4v5"/>'),
  alvo: s('<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4"/><path d="M12 12h.01"/>'),
  folha: s('<path d="M5 19C5 9 11 5 20 4c0 9-4 15-12 14M5 19c2-5 5-8 9-10"/>'),
  flor: s('<path d="M12 20s-7-4.300-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 10c0 5.700-7 10-7 10Z"/>'),
  luz: s('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.6.500 1 1.200 1 2.100h5c0-.9.400-1.600 1-2.100A6 6 0 0 0 12 3Z"/>'),
  volta: s('<path d="M20 12a8 8 0 1 1-2.500-5.800M20 4v5h-5"/>'),
  fone: s('<rect x="7" y="3" width="10" height="18" rx="2.500"/><path d="M11 18h2"/>'),
  boia: s('<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="3.500"/><path d="m6 6 3.500 3.500M18 6l-3.500 3.500M6 18l3.500-3.500M18 18l-3.500-3.500"/>'),
  cofre: s('<path d="M4 9.500C4 7 7.600 5 12 5s8 2 8 4.500S16.400 14 12 14s-8-2-8-4.500ZM4 9.500V15c0 2.500 3.600 4.500 8 4.500s8-2 8-4.500V9.500"/>'),
  onibus: s('<rect x="5" y="4" width="14" height="14" rx="3"/><path d="M5 12h14M8 18v2M16 18v2M8.500 15h.01M15.500 15h.01"/>'),
  mais1: s('<path d="M12 6v12M6 12h12"/><rect x="3.500" y="3.500" width="17" height="17" rx="5"/>'),
  caixa: s('<path d="m4 8 8-4 8 4v8l-8 4-8-4V8ZM4 8l8 4 8-4M12 12v8"/>'),
  mala: s('<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M9 8V5.500A1.500 1.500 0 0 1 10.500 4h3A1.500 1.500 0 0 1 15 5.500V8M4 13h16"/>'),
  pasta: s('<path d="M4 7a2 2 0 0 1 2-2h4l2 2.500h6a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z"/>'),
  cad: s('<rect x="5" y="11" width="14" height="9" rx="3"/><path d="M8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>'),
  sol: '<svg class="ic solz" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round" aria-hidden="true"><path d="M6 19a6 6 0 0 1 12 0Z" fill="currentColor" stroke="none"/><path d="M12 9V6M5.200 12.200 3.600 10.200M18.800 12.200l1.600-2"/></svg>',
  livro: s('<path d="M12 7c-2-1.700-4.700-2-8-1.700V18c3.300-.3 6 0 8 1.700 2-1.700 4.700-2 8-1.700V5.300c-3.300-.3-6 0-8 1.700Zm0 0v12"/>'),
  baixa: s('<path d="M12 4v11M7.500 11l4.500 4.500 4.500-4.500M5 20h14"/>'), sobe: s('<path d="M12 16V5M7.500 9 12 4.500 16.500 9M5 20h14"/>'),
  pausa: s('<path d="M9 6v12M15 6v12"/>')
});
/* troca emoji por ícone próprio nos lugares de ícone (nunca no que a pessoa escreveu) */
const M = { '🛒': 'cesta', '🍱': 'pote', '🍲': 'pote', '💸': 'conta', '🧾': 'conta', '🍳': 'panela', '🏁': 'band', '🖨️': 'imp', '🧠': 'brain', '🏠': 'casa', '🏠⚡': 'casa', '🏡': 'casa', '⚙️': 'aj', '🔄': 'volta', '🔁': 'volta', '📲': 'fone', '📊': 'coin', '💡': 'luz', '🎯': 'alvo', '💜': 'flor', '🥗': 'folha', '🎉': 'sol', '🏆': 'sol', '💰': 'cofre', '🚌': 'onibus', '💊': 'mais1', '🩺': 'mais1', '🧸': 'flor', '📦': 'caixa', '🧽': 'casa', '🧳': 'mala', '🗂️': 'pasta', '📅': 'cal', '🆘': 'boia', '🔒': 'cad', '🛁': 'casa', '🛏️': 'casa', '👕': 'casa', '🛋️': 'casa', '🌿': 'folha' };
const RE = /^\s*(\p{Extended_Pictographic}\uFE0F?(?:\p{Extended_Pictographic}\uFE0F?)*)\s*/u;
VO.trocaIcones = raiz => {
  raiz.querySelectorAll('.e,.chip,.cbar .t span,.li>span:first-child,.au-em,.au-list li,.au-lock,.ico,.au-task .tg,.au-hero b,.au-hero .pill,.au-sec b,.au-seg a i,.au-menu .tr,.au-sos,.btn,h1,h3,.sub').forEach(el => {
    const n = el.firstChild; if (!n || n.nodeType !== 3) return; const m = n.nodeValue.match(RE); if (!m) return;
    const k = M[m[1]] || M[m[1] + '\uFE0F'] || M[m[1].replace(/\uFE0F/g, '')]; if (!k) return;
    n.nodeValue = n.nodeValue.slice(m[0].length); el.insertAdjacentHTML('afterbegin', `<span class="ici">${I[k]}</span>`);
  });
};

/* ---------- sequência: 1 tarefa por dia conta; 1 folga por semana não zera ---------- */
const nF = k => Object.keys(S().feitos[k] || {}).length;
const seg = d => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return x; };
VO.sequencia = () => {
  const h = new Date(); let d = new Date(h.getFullYear(), h.getMonth(), h.getDate(), 12), n = nF(dkey(d)) ? 1 : 0;
  const usada = {}, folgas = []; let espera = [];
  for (let i = 0; i < 3000; i++) {
    d = addDays(d, -1); const k = dkey(d), w = dkey(seg(d));
    if (nF(k)) { n++; folgas.push(...espera); espera = []; }
    else { if (usada[w]) break; usada[w] = 1; espera.push(k); }
  }
  return { n, folgas };
};
const METAS = { casa: 'colocar a casa em ordem', trabalho: 'render mais no trabalho ou estudo', saude: 'cuidar da saúde', eu: 'ter tempo pra você' };
const minEu = k => S().tarefas.filter(t => t.tag === 'eu' && (S().feitos[k] || {})[t.id]).reduce((a, t) => a + (t.min || 0), 0);
const tempo = m => m < 60 ? m + ' min' : Math.floor(m / 60) + 'h' + (m % 60 ? String(m % 60).padStart(2, '0') : '');
const anel = (f, n) => { const c = 2 * Math.PI * 42; return `<div class="anel"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42"/>${f ? `<circle class="v" cx="50" cy="50" r="42" stroke-dasharray="${c * f / n} ${c}" transform="rotate(-90 50 50)"/>` : ''}</svg><div><b>${f}/${n}</b><span>feitas</span></div></div>`; };

/* ---------- HOJE ---------- */
function item(x, dk) {
  const ok = X.feito(dk, x.id);
  return `<div class="lin ${ok ? 'ok' : ''}"><time>${hm(x.h)}</time><button class="tx" data-a="editar" data-id="${x.id}"><b>${esc(x.t)}</b><small>${esc(x.s || '')}${x.min && !x.fixo && !/minuto/.test(x.s || '') ? (x.s ? ', ' : '') + x.min + '\u00a0min' : ''}</small></button><button class="chk" data-a="feito" data-id="${x.id}" data-d="${dk}" aria-label="${ok ? 'Desmarcar' : 'Marcar como feito'}: ${esc(x.t)}">${ok ? I.check : ''}</button></div>`;
}
V.hoje = () => {
  const P = S().perfil, d = new Date(), dk = dkey(d), ts = X.tarefasDoDia(d.getDay(), dk), n = nowMin();
  const feitas = ts.filter(x => X.feito(dk, x.id)), pend = ts.filter(x => !X.feito(dk, x.id)), id = X.agoraId(ts, dk), at = pend.find(x => x.id === id);
  const antes = pend.filter(x => x !== at && x.h < n && x.h + x.min <= n), dep = pend.filter(x => x !== at && !antes.includes(x)), late = X.atrasadas(ts, dk), nx = X.proximaLicao(), sq = VO.sequencia();
  const sub = !ts.length ? 'O seu dia pronto começa amanhã cedo.' : !pend.length ? 'Tudo feito por hoje. Agora é descanso sem culpa.' : pend.length === 1 ? 'Falta só 1 coisa hoje.' : `Faltam ${pend.length} coisas no seu dia.`;
  const dw = d.getDay(), resumo = dw === 0 || dw === 1, sm = resumo && semana(dw === 1 ? 1 : 0);
  return bar('', '', `<a class="seq" href="#/perfil" aria-label="Sua sequência">${I.sol}${sq.n ? sq.n + (sq.n === 1 ? ' dia' : ' dias seguidos') : 'Comece hoje'}</a>`) + `<main class="wrap">
    <h1 class="h1">${X.saud()}, ${esc(P.nome)}</h1><p class="sub">${sub}</p>
    ${METAS[P.prio] ? `<p class="meta-l">${I.alvo}<span>Sua meta: ${METAS[P.prio]}</span></p>` : ''}
    ${at ? `<section class="agora"><div class="cima"><div><p class="qd">${at.h <= n ? 'Agora' : 'A seguir'}, ${hm(at.h)}</p><h2>${esc(at.t)}</h2><p class="det">${esc(at.s || (at.min + ' minutos'))}</p></div>${anel(feitas.length, ts.length)}</div>
      <div class="acoes">${at.fixo ? '' : `<button class="btn cl" data-a="tm-ini" data-id="${at.id}">${I.tri}Começar</button>`}<button class="btn ${at.fixo ? 'cl' : 'esc'}" data-a="feito" data-id="${at.id}" data-d="${dk}">Já fiz</button></div></section>`
      : !pend.length && ts.length ? `<section class="agora fim">${I.sol}<h2>Dia completo</h2><p class="det">${feitas.length} de ${ts.length} feitas. Sua sequência está em ${sq.n} ${sq.n === 1 ? 'dia' : 'dias'}.</p></section>`
      : `<section class="agora"><div class="cima"><div><p class="qd">${DIAS[dw]}</p><h2>${ts.length ? 'O dia já está terminando' : 'Hoje é só conhecer o app'}</h2><p class="det">${ts.length ? 'Marque o que você fez.' : 'Amanhã a sua rotina já aparece aqui.'}</p></div>${ts.length ? anel(feitas.length, ts.length) : ''}</div></section>`}
    ${VO.atalhos ? VO.atalhos(pend.some(x => !x.fixo)) : ''}
    ${sm && sm.feitas ? `<a class="aviso" href="#/semana/${dw === 1 ? 'passada' : 'resumo'}">${I.sol}<div><b>O resumo da sua semana está pronto</b><small>${sm.feitas} tarefas feitas em ${sm.ativos} ${sm.ativos === 1 ? 'dia' : 'dias'}</small></div>${I.chev}</a>` : ''}
    ${dep.length ? `<h2 class="h2">Depois</h2>${dep.map(x => item(x, dk)).join('')}` : ''}
    ${antes.length ? `<div class="cab"><h2 class="h2">Mais cedo</h2>${late.length ? '<button class="lk" data-a="reorg">Encaixar no resto do dia</button>' : ''}</div>${antes.map(x => item(x, dk)).join('')}` : ''}
    ${feitas.length ? `<details class="feitas" ${VO.abreF ? 'open' : ''}><summary data-a="abre-f">Já feitas (${feitas.length})${I.chev}</summary>${feitas.map(x => item(x, dk)).join('')}</details>` : ''}
    <button class="add" data-a="nova">${I.plus} Adicionar ao meu dia</button>
    ${VO.autoEntrada ? VO.autoEntrada() : ''}
    ${nx ? `<h2 class="h2">Sua próxima aula</h2><a class="aula" href="#/modulos/${nx.m.id}/${nx.i}"><img src="imagens/th/${nx.m.img}" alt=""><div><b>${esc(nx.m.licoes[nx.i].t)}</b><small>${esc(nx.m.n)}, ${nx.m.licoes[nx.i].min} min de leitura</small></div>${I.chev}</a>` : ''}
    </main>` + tabs('hoje');
};
A['abre-f'] = (el, e) => { e.preventDefault(); VO.abreF = !VO.abreF; VO.render(); };
const feitoOld = A.feito;
A.feito = el => { const dk = el.dataset.d; feitoOld(el); if (dk === dkey() && S().feitos[dk] && S().feitos[dk][el.dataset.id]) { novasConq(); const ts = X.tarefasDoDia(new Date().getDay(), dk); if (ts.length && ts.every(x => X.feito(dk, x.id))) window.scrollTo({ top: 0, behavior: 'smooth' }); } };

/* cronômetro */
let TM = null, tick = 0;
const falta = () => Math.max(0, TM.pausa != null ? TM.pausa : Math.round((TM.fim - Date.now()) / 1000));
function pinta() {
  const el = $('#tm-n'); if (!TM || !el) { clearInterval(tick); TM = null; return; }
  const f = falta(), c = 2 * Math.PI * 45; el.textContent = String(Math.floor(f / 60)).padStart(2, '0') + ':' + String(f % 60).padStart(2, '0');
  $('#tm-a').setAttribute('stroke-dasharray', `${c * f / TM.tot} ${c}`);
  if (!f) { clearInterval(tick); $('#tm-s').textContent = 'O tempo acabou. Conseguiu terminar?'; $('#tm-p').style.display = 'none'; try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) {} }
}
A['tm-ini'] = el => {
  const dk = dkey(), x = X.tarefasDoDia(new Date().getDay(), dk).find(t => t.id === el.dataset.id); if (!x) return;
  TM = { tot: x.min * 60, fim: Date.now() + x.min * 60000, pausa: null };
  modal(`<div class="tm"><h3>${esc(x.t)}</h3><p class="mut" id="tm-s">${esc(x.s || 'Uma coisa de cada vez.')}</p><div class="tm-r"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45"/><circle class="v" id="tm-a" cx="50" cy="50" r="45" transform="rotate(-90 50 50)"/></svg><b id="tm-n"></b></div>
    <button class="btn pri" data-a="tm-ok" data-id="${x.id}" data-d="${dk}">Terminei</button><button class="btn gh" id="tm-p" data-a="tm-p">Pausar</button><button class="btn txt" data-a="fechar" data-f="1">Sair sem marcar</button></div>`);
  clearInterval(tick); tick = setInterval(pinta, 500); pinta();
};
A['tm-p'] = el => { if (!TM) return; if (TM.pausa == null) { TM.pausa = falta(); el.textContent = 'Continuar'; } else { TM.fim = Date.now() + TM.pausa * 1000; TM.pausa = null; el.textContent = 'Pausar'; } };
A['tm-ok'] = el => { closeModal(); if (!X.feito(el.dataset.d, el.dataset.id)) A.feito(el); };

/* ---------- RESUMO DA SEMANA (segunda a domingo) ---------- */
function semana(off) {
  const ini = addDays(seg(new Date()), -7 * off), hoje = dkey(), fol = VO.sequencia().folgas;
  const dias = [0, 1, 2, 3, 4, 5, 6].map(i => { const d = addDays(ini, i), k = dkey(d), tot = X.tarefasDoDia(d.getDay(), k).length; return { d, k, dw: d.getDay(), f: nF(k), tot, fut: k > hoje, folga: fol.includes(k), eu: minEu(k) }; });
  return { ini, dias, feitas: dias.reduce((a, x) => a + x.f, 0), ativos: dias.filter(x => x.f).length, eu: dias.reduce((a, x) => a + x.eu, 0), noites: dias.filter(x => x.eu).length, cheios: dias.filter(x => x.f && x.f >= x.tot).length };
}
const semanaOld = V.semana;
const abas = c => `<div class="seg"><button class="${c ? '' : 'on'}" data-a="ir" data-h="semana">Planejar</button><button class="${c ? 'on' : ''}" data-a="ir" data-h="semana/resumo">Resumo</button></div>`;
A.ir = el => VO.u.go(el.dataset.h);
V.semana = r => {
  if (!r[1]) return semanaOld(r).replace('<main class="wrap">', '<main class="wrap">' + abas(0));
  const off = r[1] === 'passada' ? 1 : 0, w = semana(off), fimS = addDays(w.ini, 6), max = Math.max(1, ...w.dias.map(x => x.f)), dm = d => d.getDate() + '/' + String(d.getMonth() + 1).padStart(2, '0'), L = S().leve || {};
  const ruim = w.dias.filter(x => x.k < dkey() && x.tot && x.f / x.tot < .5 && w.ativos > 2).sort((a, b) => a.f / a.tot - b.f / b.tot)[0], nome = i => DIAS[i].toLowerCase();
  const tit = w.eu ? `você teve<br><em>${tempo(w.eu)} só pra você</em>` : w.feitas ? `você fez<br><em>${w.feitas} ${w.feitas === 1 ? 'tarefa' : 'tarefas'}</em>` : 'sua semana<br><em>começa agora</em>';
  return bar('Resumo da semana', 'hoje') + `<main class="wrap">${abas(1)}
    <div class="per"><button class="bk" ${off ? 'disabled' : ''} data-a="ir" data-h="semana/passada" aria-label="Semana passada">${I.back}</button><span>${dm(w.ini)} a ${dm(fimS)}</span><button class="bk vira" ${off ? '' : 'disabled'} data-a="ir" data-h="semana/resumo" aria-label="Esta semana">${I.back}</button></div>
    <h1 class="h1 res">${esc(S().perfil.nome)}, ${tit}</h1>
    <p class="sub">${w.eu ? `Em ${w.noites} ${w.noites === 1 ? 'dia' : 'dias'}, o seu horário foi respeitado.` : w.feitas ? 'Marque também o seu tempo: ele conta aqui.' : 'Marque a primeira tarefa e o gráfico começa a encher.'}</p>
    <div class="graf">${w.dias.map(x => `<div><div class="col">${x.f ? `<i class="${x.f >= x.tot ? 'ch' : ''}" style="height:${Math.max(16, x.f / max * 112)}px"><u>${x.f}</u></i>` : x.folga ? '<span>Folga</span>' : `<i class="v"></i>`}</div><small class="${x.k === dkey() ? 'hj' : ''}">${D3[x.dw]}</small></div>`).join('')}</div>
    <div class="nums3"><div><b>${w.feitas}</b><small>${w.feitas === 1 ? 'tarefa feita' : 'tarefas feitas'}</small></div><div><b>${w.ativos}</b><small>${w.ativos === 1 ? 'dia ativo' : 'dias ativos'}</small></div><div><b>${w.cheios}</b><small>${w.cheios === 1 ? 'dia completo' : 'dias completos'}</small></div></div>
    ${ruim && !L[ruim.dw] ? `<section class="suave"><b>${DIAS[ruim.dw]} foi o dia mais puxado.</b><p>Quer deixar só o essencial ${ruim.dw === 0 || ruim.dw === 6 ? 'nesse dia' : 'nas próximas'}? O que você adicionou continua lá.</p><button class="btn pri sm" data-a="leve" data-k="${ruim.dw}">Aliviar ${ruim.dw === 0 || ruim.dw === 6 ? 'o' : 'a'} ${nome(ruim.dw)}</button></section>` : ''}
    ${Object.keys(L).filter(k => L[k]).map(k => `<div class="lin"><span class="tx"><b>${DIAS[k]} mais leve</b><small>Só o essencial nesse dia</small></span><button class="lk" data-a="leve" data-k="${k}">Desfazer</button></div>`).join('')}
    </main>` + tabs('semana');
};
A.leve = el => { const z = S(), k = el.dataset.k; z.leve = z.leve || {}; z.leve[k] = z.leve[k] ? 0 : 1; save(); VO.render(); toast(z.leve[k] ? 'Pronto, esse dia ficou mais leve' : 'Dia completo de volta'); };

/* ---------- conquistas ---------- */
const CONQ = [['um', 'Primeiro passo', 'Marcar 1 tarefa', () => Object.keys(S().feitos).some(nF)],
  ['cheio', 'Dia completo', 'Fazer tudo de um dia', () => { const k = dkey(), t = X.tarefasDoDia(new Date().getDay(), k); return t.length && t.every(x => X.feito(k, x.id)); }],
  ['sete', 'Primeira semana', '7 dias de sequência', () => VO.sequencia().n >= 7],
  ['eu7', 'Meu tempo é sagrado', '7 dias com tempo pra você', () => Object.keys(S().feitos).filter(k => minEu(k)).length >= 7],
  ['aula', 'Aluna dedicada', 'Terminar 5 aulas', () => Object.keys(S().licoes).length >= 5],
  ['mes', 'Um mês em ordem', '30 dias de sequência', () => VO.sequencia().n >= 30]];
function novasConq() { const z = S(); z.conq = z.conq || {}; let nova = ''; CONQ.forEach(c => { if (!z.conq[c[0]] && c[3]()) { z.conq[c[0]] = dkey(); nova = c[1]; } }); if (nova) { save(); setTimeout(() => toast('Conquista: ' + nova), 300); } }

/* ---------- MAIS ---------- */
const G = [['Comida', [['pote', 'mais/marmitas', 'Marmitas da semana', 'Cardápio e lista de compras'], ['cesta', 'mais/mercado', 'Lista do mercado', 'Separada por corredor'], ['panela', 'mais/receitas', '50 receitas', 'Prontas em 15 minutos']]],
  ['Casa e dinheiro', [['conta', 'mais/contas', 'Contas do mês', 'Vencimentos e o que já foi pago'], ['imp', 'mais/checklists', 'Checklists', 'Mercado, faxina, viagem e mais']]],
  ['Cabeça e hábito', [['brain', 'mais/cabeca', 'Cabeça leve', 'Anote o que não quer esquecer'], ['band', 'mais/desafio', 'Desafio 3 dias', 'Uma missão por dia']]]];
V.mais = () => bar() + `<main class="wrap"><h1 class="h1">Ferramentas</h1>${VO.autoEntrada ? VO.autoEntrada() : ''}${VO.extrasEntrada ? VO.extrasEntrada() : ''}
  ${VO.presentes ? VO.presentes() : ''}
  ${G.map(g => `<h2 class="h2">${g[0]}</h2>${g[1].map(t => `<a class="fer" href="#/${t[1]}">${I[t[0]]}<span><b>${t[2]}</b><small>${t[3]}</small></span>${I.chev}</a>`).join('')}`).join('')}
  <h2 class="h2">Você</h2><a class="fer" href="#/perfil">${I.aj}<span><b>Minha rotina e ajustes</b><small>Conquistas, cor do app, horários e cópia</small></span>${I.chev}</a></main>` + tabs('mais');

/* ---------- PERFIL ---------- */
const CORES = [['', 'Roxo', '#5B21B6'], ['ameixa', 'Ameixa', '#8E2457'], ['mata', 'Mata', '#1E5B4A'], ['noite', 'Noite', '#26407F']];
VO.aplicaCor = () => { document.body.dataset.cor = S().cor || ''; };
V.perfil = () => { novasConq(); const z = S(), sq = VO.sequencia(), cq = z.conq || {}; return bar('Minha rotina e ajustes', 'mais') + `<main class="wrap">
  <section class="agora per2"><div class="cima"><div><p class="qd">Sua sequência</p><h2>${sq.n} ${sq.n === 1 ? 'dia' : 'dias'}</h2><p class="det">1 tarefa feita já conta o dia. E você tem 1 folga por semana.</p></div>${I.sol}</div></section>
  <h2 class="h2">Conquistas</h2><div class="cqs">${CONQ.map(c => `<div class="${cq[c[0]] ? 'on' : ''}">${I.sol}<b>${c[1]}</b><small>${c[2]}</small></div>`).join('')}</div>
  <h2 class="h2">Cor do app</h2><div class="cores">${CORES.map(c => `<button class="${(z.cor || '') === c[0] ? 'on' : ''}" data-a="cor" data-k="${c[0]}"><i style="background:${c[2]}">${(z.cor || '') === c[0] ? I.check : ''}</i>${c[1]}</button>`).join('')}</div>
  <h2 class="h2">Ajustes</h2>
  <button class="fer" data-a="refazer">${I.volta}<span><b>Refazer as 3 perguntas</b><small>Acorda ${esc(z.perfil.acorda)}, dorme ${esc(z.perfil.dorme)}</small></span>${I.chev}</button>
  <a class="fer" href="#/mais/instalar">${I.fone}<span><b>Colocar na tela do celular</b><small>Abra como um app, sem navegador</small></span>${I.chev}</a>
  <h2 class="h2">Cópia de segurança</h2><p class="sub">Tudo o que você marca fica só neste aparelho. Guarde uma cópia antes de trocar de celular.</p>
  <button class="fer" data-a="cp-sai">${I.baixa}<span><b>Guardar uma cópia</b><small>Baixa um arquivo com tudo o que é seu</small></span>${I.chev}</button>
  <button class="fer" data-a="cp-ent">${I.sobe}<span><b>Restaurar uma cópia</b><small>Use o arquivo que você guardou</small></span>${I.chev}</button>
  <input type="file" id="cp-f" accept=".json,application/json" data-c="cp-f" hidden></main>` + tabs('mais'); };
A.cor = el => { S().cor = el.dataset.k; save(); VO.aplicaCor(); VO.render(); };
const CH2 = ['vo_estado_v1', 'vo_auto_v1'];
A['cp-sai'] = () => { save(); const o = { app: 'vida-em-ordem', data: dkey(), dados: {} }; CH2.forEach(k => { const v = localStorage.getItem(k); if (v) o.dados[k] = JSON.parse(v); });
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(o)], { type: 'application/json' })); a.download = 'vida-em-ordem-' + dkey() + '.json'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); toast('Cópia guardada'); };
A['cp-ent'] = () => $('#cp-f').click();
let CP = null;
VO.CH['cp-f'] = el => { const f = el.files[0]; if (!f) return; f.text().then(t => { const o = JSON.parse(t), e = o.dados && o.dados.vo_estado_v1; if (o.app !== 'vida-em-ordem' || !e || e.v !== 1 || !e.perfil || !Array.isArray(e.tarefas)) throw 0; CP = o.dados;
  modal(`<h3>Restaurar esta cópia?</h3><p class="mut">Ela é de ${esc(String(o.data).split('-').reverse().join('/'))} e vai substituir o que está neste aparelho.</p><button class="btn pri" style="margin-top:16px" data-a="cp-ok">Restaurar</button><button class="btn txt" data-a="fechar" data-f="1">Cancelar</button>`); }).catch(() => toast('Esse arquivo não é uma cópia do app')); el.value = ''; };
A['cp-ok'] = () => { CH2.forEach(k => { if (CP[k]) localStorage.setItem(k, JSON.stringify(CP[k])); }); location.hash = '#/hoje'; location.reload(); };
})(window.VO);
