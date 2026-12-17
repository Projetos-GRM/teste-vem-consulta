const servicos = [
  ['Pronto atendimento', 'Médico disponível agora'],
  ['Agendar consulta', 'Escolha seu especialista'],
  ['Consulta com psicólogo', 'Apoio emocional online']
];
const formatoMes = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' });
const formatoDia = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long' });
const cupom = 'VEMCONSULTA2026';
let aplicado = false;
const icone = (id, tamanho) => `<img alt="" src="assets/${id}.svg" width="${tamanho}" height="${tamanho}">`;
const setaAgendamento = () => `<span class="seta seta-agendamento">${icone('a4da0',16)}${icone('ee4cb',16)}</span>`;
const limpar = texto => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

function iconeServico(indice) {
  const cerebro = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
    <path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>
  </svg>`;
  return `<span class="icone-servico" aria-hidden="true">${indice === 2 ? cerebro : ''}</span>`;
}

function tipoAtendimento(indice) {
  const [nome, descricao] = servicos[indice];
  return `<div class="cabecalho-servico cor${indice}">
    ${iconeServico(indice)}
    <div><h1>${nome}</h1><p>${descricao}</p></div>
    <a href="/" aria-label="Trocar atendimento" title="Trocar atendimento">
      <span>Trocar atendimento</span>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M7 7h14m-4-4 4 4-4 4M17 17H3m4-4-4 4 4 4"/>
      </svg>
    </a>
  </div>`;
}
function inicio() {
  const opcoes = [
    ['pronto-atendimento', 'Pronto atendimento', 'Médico disponível pra te atender agora'],
    ['agendamento', 'Agendar consulta', 'Agende seu atendimento em poucos cliques'],
    ['telepsicologia', 'Consulta com psicólogo', 'Encontre apoio emocional sem sair de casa']
  ];
  return `<section aria-labelledby="orientacao">
    <h2 id="orientacao">Escolha o tipo de atendimento</h2>
    <div class="escolhas">${opcoes.map(([rota, titulo, texto], indice) => `
      <a class="escolha cor${indice}" href="/${rota}">
        <div class="topo-escolha">
          ${iconeServico(indice)}
          ${indice === 0 ? '<span class="disponivel">Online 24h</span>' : ''}
          <span class="seta-servico"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M6 5h13v13"/></svg></span>
        </div>
        <h3>${titulo}</h3><p>${texto}</p>
      </a>`).join('')}</div></section>`;
}
function etapas(atual = 0) {
  return '<ol class="etapas" aria-label="Progresso">' + ['Agendamento','Acesso','Pagamento'].map((nome,i) =>
    `<li ${i === atual ? 'aria-current="step"' : i < atual ? 'class="etapa-concluida"' : ''}>${i ? icone('b87e8',16) : ''}<span>${i < atual ? icone('f39dc',16) : i+1}</span>${nome}</li>`
  ).join('') + '</ol>';
}
function resumo(medico, especialidade, telepsicologia = false, pagamento) {
  const desconto = aplicado;
  return `<aside>
    ${pagamento ? pagamento.resumo : medico ? `<a class="painel especialidade-atual cartao-agendamento" data-etapa="${telepsicologia ? 'telepsicologia' : 'especialidade'}">${especialidade}${setaAgendamento()}</a>` : ''}
    <section class="painel resumo">
      <form id="form-cupom"><h2><label for="cupom">Cupom de desconto</label></h2>
      <div class="campo-cupom">
        <div class="entrada-cupom">
          <input id="cupom" placeholder="Insira cupom" value="${desconto ? cupom : ''}" aria-describedby="erro-cupom" ${desconto ? 'readonly' : ''}>
          <p id="erro-cupom" class="erro-cupom" aria-live="polite"></p>
        </div>
        <button type="submit" ${desconto ? 'hidden' : ''}>Aplicar</button>
        <button type="button" class="remover-cupom" ${desconto ? '' : 'hidden'}>Remover</button>
      </div></form>
      <img class="linha-fina" src="assets/29454.svg" alt="">
      <div class="valores"><p>Valor da consulta <strong>R$ 109,90</strong></p>${desconto ? '<p>Cupom de desconto <strong class="desconto">-R$ 20,00</strong></p>' : ''}</div>
      <img class="linha-fina" src="assets/29454.svg" alt="">
      <div class="total">Valor total<b>${desconto ? 'R$ 89,90' : 'R$ 109,90'}</b></div>
    </section>
    <div class="painel voltar"><a data-etapa="${pagamento ? pagamento.voltar : medico && !telepsicologia ? 'especialidade' : 'inicio'}">${icone('a5395',14)}${pagamento ? 'Voltar para agendamento' : telepsicologia ? 'Voltar para tipo' : 'Voltar'}</a></div>
  </aside>`;
}
function opcoesEspecialidades(lote, rota) {
  return lote.map(({id,nome,descricao}) =>
    `<a class="opcao" href="${location.pathname}" data-etapa="${rota}/${id}"><span><b>${nome}</b><small>${descricao}</small></span><span aria-hidden="true" class="avancar">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M4 12h16m-7-7 7 7-7 7"/>
      </svg>
    </span></a>`
  ).join('');
}

let observadorLista;
function iniciarLista(catalogo, rota) {
  const lista = document.querySelector('.lista');
  const busca = document.querySelector('.buscar input');
  const vazio = document.querySelector('#vazio');
  let resultados;
  let exibidas;

  function carregarLote() {
    observadorLista?.disconnect();
    const lote = resultados.slice(exibidas, observadorLista ? exibidas + 8 : resultados.length);
    lista.insertAdjacentHTML('beforeend', opcoesEspecialidades(lote, rota));
    exibidas += lote.length;
    if (exibidas < resultados.length) observadorLista.observe(lista.lastElementChild);
  }

  if ('IntersectionObserver' in window) {
    observadorLista = new IntersectionObserver(entradas => {
      if (lista.isConnected && entradas.some(e => e.isIntersecting && e.target === lista.lastElementChild)) {
        carregarLote();
      }
    });
  }

  function filtrar() {
    const termo = limpar(busca.value);
    const exata = catalogo.find(item => limpar(item.nome) === termo);
    resultados = exata ? [exata] : catalogo.filter(item => limpar(item.nome + ' ' + item.descricao).includes(termo));
    exibidas = 0;
    lista.replaceChildren();
    vazio.hidden = resultados.length > 0;
    carregarLote();
  }
  busca.addEventListener('input', filtrar);
  filtrar();
}
function calendario(p) {
  const [ano, mes] = p.meses[p.mes].split('-').map(Number);
  const primeiroDia = new Date(ano, mes - 1, 1);
  const ultimoDia = new Date(ano, mes, 0).getDate();
  return `<div class="mes"><h3>Selecione o dia</h3><span>
  <button data-mes="-1" aria-label="Mês anterior" ${p.mes === 0 ? 'disabled' : ''}>${icone('b4070',16)}</button>
  <time class="nome-mes">${formatoMes.format(primeiroDia)}</time>
  <button data-mes="1" aria-label="Próximo mês" ${p.mes === p.meses.length - 1 ? 'disabled' : ''}>${icone('6158b',16)}</button></span></div>
  <div class="semana">${['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'].map(d=>'<span>'+d+'</span>').join('')}</div>
  <div class="dias" style="--primeira-coluna:${primeiroDia.getDay() + 1}">${Array.from({length:ultimoDia},(_,i)=>{
    const dia = i + 1;
    const data = new Date(ano, mes - 1, dia);
    const chave = chaveData(data);
    return p.agenda.has(chave)
      ? `<button data-dia="${chave}" aria-label="${formatoDia.format(data)}" aria-pressed="${chave === p.dia}">${dia}</button>`
      : `<span>${dia}</span>`;
  }).join('')}</div>`;
}
function horarios(p) {
  return (p.agenda.get(p.dia) ?? []).map(hora =>
    `<button type="button" data-hora="${hora}" aria-label="${p.nome}, ${hora}">${hora}</button>`
  ).join('');
}
function cartao(p,i) {
  const nota = p.nota ? `<span class="nota">${icone('cb115',16)}<b>${p.nota}</b><small>(${p.avaliacoes})</small></span>` : '';
  return `<article class="profissional${p.experiencia ? ' profissional-experiencia' : ''}" data-busca="${p.nome}">
    <div class="perfil"><div aria-hidden="true" class="foto foto${i}">${p.foto ? `<img src="assets/${p.foto}.png" alt="">` : p.nome.split(' ').map(parte => parte[0]).join('')}</div>
      <div class="bio"><div class="identidade"><div>
        ${p.experiencia ? `<p class="area-profissional">${p.area}</p>` : ''}
        <h3>${p.nome}</h3><p>Perfil demonstrativo</p>
      </div>${p.experiencia ? `<label class="escolher-profissional">
        <input type="radio" name="profissional" aria-label="Selecionar ${p.nome}">
        ${icone('ef171',16)}</label>` : nota}</div>
      ${p.experiencia ? `<div class="experiencia-profissional">${nota}<span>•</span><span>${p.experiencia}</span></div>` : ''}
      <p>${p.bio}</p></div>
    </div>
    <img class="linha-fina" src="assets/08de0.svg" alt="">
    <div class="agenda"><div class="calendario">${calendario(p)}</div>
    <div class="horarios"><h3>Horários</h3><p>Escolha a hora da sua consulta.</p><div class="horas" aria-live="polite">${horarios(p)}</div></div></div>
  </article>`;
}
function vincularAgenda(cartao, profissional, servico) {
  const grade = cartao.querySelector('.calendario');
  const vagas = cartao.querySelector('.horas');
  grade.addEventListener('click', evento => {
    const mes = evento.target.closest('[data-mes]');
    const dia = evento.target.closest('[data-dia]');
    if (mes) {
      profissional.mes += Number(mes.dataset.mes);
      profissional.dia = [...profissional.agenda.keys()].find(chave => chave.startsWith(profissional.meses[profissional.mes]));
      grade.innerHTML = calendario(profissional);
      vagas.innerHTML = horarios(profissional);
      grade.querySelector('[data-mes]:enabled')?.focus();
    }
    if (dia) {
      profissional.dia = dia.dataset.dia;
      grade.querySelectorAll('[data-dia]').forEach(botao => botao.setAttribute('aria-pressed', String(botao === dia)));
      vagas.innerHTML = horarios(profissional);
    }
  });
  vagas.addEventListener('click', evento => {
    const horario = evento.target.closest('[data-hora]');
    if (!horario) return;
    prepararPagamento(servico, {
      nome: profissional.nome,
      area: profissional.area,
      foto: profissional.foto,
      dia: profissional.dia,
      hora: horario.dataset.hora,
      voltar: history.state.etapa
    });
    irParaEtapa('acesso');
  });
}
function vincularCupom(form, aoAtualizar = () => {}) {
  const campo = form.elements.cupom;
  const aplicar = form.querySelector('[type="submit"]');
  const remover = form.querySelector('.remover-cupom');
  const erro = form.querySelector('#erro-cupom');

  function limparErro() {
    campo.removeAttribute('aria-invalid');
    erro.textContent = '';
  }

  function atualizarCupom(ativo) {
    aplicado = ativo;
    campo.value = ativo ? cupom : '';
    campo.readOnly = ativo;
    aplicar.hidden = ativo;
    remover.hidden = !ativo;
    const modelo = document.createElement('template');
    modelo.innerHTML = resumo(false);
    for (const seletor of ['.valores', '.total']) {
      document.querySelector(seletor).replaceWith(modelo.content.querySelector(seletor));
    }
    aoAtualizar();
    (ativo ? remover : campo).focus();
  }

  campo.addEventListener('input', limparErro);
  form.addEventListener('submit', evento => {
    evento.preventDefault();
    if (aplicado) return;
    if (campo.value.trim().toUpperCase() === cupom) {
      limparErro();
      atualizarCupom(true);
      return;
    }
    campo.setAttribute('aria-invalid', 'true');
    erro.textContent = 'Cupom inválido.';
    campo.focus();
  });
  remover.addEventListener('click', () => atualizarCupom(false));
}
function renderizar() {
  observadorLista?.disconnect();
  observadorLista = undefined;
  const servicoAtual = location.pathname.split('/')[1];
  const servicoValido = servicosPagamento.includes(servicoAtual);
  const primeira = servicoAtual === 'agendamento' ? 'especialidade' : servicoAtual;
  let etapa = history.state?.etapa || primeira;
  // A seleção fica só em memória. Ao recarregar, nunca inventar uma consulta.
  if (!servicoValido) {
    etapa = 'inicio';
    if (location.pathname !== '/' || location.hash) history.replaceState(null, '', '/');
  } else if (etapa === 'conclusao') {
    if (ultimaConsultaPaga?.servico !== servicoAtual) etapa = primeira;
  } else if (['acesso', 'pagamento'].includes(etapa)) {
    if (consultaEmPagamento?.servico !== servicoAtual) etapa = primeira;
  }
  if (!['acesso', 'pagamento'].includes(etapa)) consultaEmPagamento = undefined;
  history.replaceState({ etapa }, '');
  const [rota, especialidadeId] = etapa.split('/');
  const id = ['acesso', 'pagamento', 'conclusao'].includes(rota) ? servicoAtual : especialidadeId;

  if (rota === 'pagamento' || rota === 'conclusao') {
    renderizarPagamentoOuConclusao(rota, id);
    return;
  }
  if (rota === 'acesso') {
    const servico = id;
    document.title = 'Acesso | Vem Consulta';
    document.body.dataset.tela = 'acesso';
    document.querySelector('#tipo').innerHTML = tipoAtendimento(servicosPagamento.indexOf(servico));
    const fluxo = document.querySelector('#fluxo');
    const continuar = () => irParaEtapa('pagamento');
    const login = () => iniciarAcesso(fluxo, consultaEmPagamento.voltar, continuar);
    const conta = contaAtual();
    if (!conta) login();
    else {
      fluxo.innerHTML = `${etapas(1)}<section class="painel painel-acesso">
        <div class="form-acesso"><h2>Confirme sua conta</h2><p></p>
        <button class="acao-acesso">Continuar para pagamento</button>
        <button class="acao-acesso-secundaria">Acessar com outro CPF</button>
        <a class="link-acesso" data-etapa="${consultaEmPagamento.voltar}">Voltar para o agendamento</a></div></section>`;
      fluxo.querySelector('p').textContent = `${conta.nome} · CPF final ${conta.final}`;
      fluxo.querySelector('.acao-acesso').onclick = continuar;
      fluxo.querySelector('.acao-acesso-secundaria').onclick = login;
    }
    return;
  }
  const pronto = rota === 'pronto-atendimento';
  if (pronto) {
    document.title = 'Pronto Atendimento | Vem Consulta';
    document.body.dataset.tela = 'pronto-atendimento';
    document.querySelector('#tipo').innerHTML = tipoAtendimento(0);
    const fluxo = document.querySelector('#fluxo');
    fluxo.innerHTML = `${etapas()}<section class="painel painel-triagem" aria-labelledby="titulo-triagem"></section>`;
    iniciarTriagem(fluxo.querySelector('.painel-triagem'));
    return;
  }
  const telepsicologia = rota === 'telepsicologia';
  const catalogo = telepsicologia ? especialidadesTelepsicologia : especialidades;
  const especialidade = catalogo.find(item => item.id === id) ?? (!telepsicologia && /^[0-7]$/.test(id) ? catalogo[Number(id)] : undefined);
  const medico = (rota === 'medico' || telepsicologia) && Boolean(especialidade);
  const principal = !telepsicologia && rota !== 'medico' && rota !== 'especialidade';
  const nome = especialidade?.nome;
  const profissionais = medico ? profissionaisDemo(especialidade, new Date(), catalogo).map(p => {
    const dias = [...p.agenda.keys()];
    return { ...p, dia: dias[0], meses: [...new Set(dias.map(dia => dia.slice(0, 7)))], mes: 0 };
  }) : [];
  document.title = (telepsicologia ? 'Telepsicologia' : principal ? 'Início' : medico ? 'Selecionar médico' : 'Selecionar especialidade') + ' | Vem Consulta';
  document.body.dataset.tela = principal ? 'inicio' : medico ? 'medico' : 'especialidade';
  document.querySelector('#tipo').innerHTML = principal ? '' : tipoAtendimento(telepsicologia ? 2 : 1);
  document.querySelector('#fluxo').innerHTML = principal ? inicio() : `${etapas()}<div class="conteudo">${resumo(medico,nome,telepsicologia)}
    <section class="painel selecao"><div><h2>${medico ? 'Escolha o profissional' : 'Escolha a especialidade'}</h2>
    <p>${medico ? 'Selecione um dia e horário. Os perfis e horários são fictícios.' : 'Selecione uma área para ver os profissionais disponíveis.'}</p></div>
    <label class="buscar">${icone('1bc85',20)}<input type="search" aria-label="Buscar ${medico ? 'profissional' : 'especialidade'}" placeholder="Buscar ${medico ? 'profissional' : 'especialidade'}"></label>
    ${medico ? profissionais.map(cartao).join('') : '<div class="lista"></div>'}
    <p id="vazio" role="status" hidden>Nenhum resultado encontrado.</p></section></div>`;
  document.querySelectorAll('.profissional').forEach((cartao, indice) => {
    vincularAgenda(cartao, profissionais[indice], telepsicologia ? 'telepsicologia' : 'agendamento');
  });
  if (!principal && !medico) iniciarLista(catalogo, telepsicologia ? 'telepsicologia' : 'medico');
  if (medico) document.querySelector('.buscar input').addEventListener('input', e => {
    const itens = [...document.querySelectorAll('[data-busca]')];
    itens.forEach(item => item.hidden = !limpar(item.dataset.busca).includes(limpar(e.target.value)));
    document.querySelector('#vazio').hidden = itens.some(item=>!item.hidden);
  });
  const formCupom = document.querySelector('#form-cupom');
  if (formCupom) vincularCupom(formCupom);
}
function irParaEtapa(etapa, substituir = false) {
  if (etapa === 'inicio') {
    history.pushState({}, '', '/');
    atualizarPagina();
    return;
  }
  if (substituir) history.replaceState({ etapa }, '');
  else history.pushState({ etapa }, '');
  atualizarPagina();
}

function atualizarPagina() {
  renderizar();
  document.querySelectorAll('a[data-etapa]').forEach(link => {
    link.href = link.dataset.etapa === 'inicio' ? '/' : location.pathname;
  });
  document.querySelector('main').focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

document.addEventListener('click', evento => {
  const link = evento.target.closest('a[data-etapa]');
  if (!link || evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
  evento.preventDefault();
  irParaEtapa(link.dataset.etapa);
});
window.addEventListener('popstate', atualizarPagina);
atualizarPagina();
