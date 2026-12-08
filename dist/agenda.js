const servicos = [
  ['Pronto Atendimento', 'Médico disponível agora', '3f96e', '2f765'],
  ['Agendar Consulta', 'Escolha seu especialista', '894c5', 'c6fb3'],
  ['Telepsicologia', 'Apoio emocional online', '2f70d', 'ed863'],
  ['Nutricionista', 'Orientação alimentar', 'b4ea5', 'afed6']
];
const formatoMes = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' });
const formatoDia = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long' });
const cupom = 'VEMCONSULTA2026';
let aplicado = false;
const icone = (id, tamanho) => `<img alt="" src="assets/${id}.svg" width="${tamanho}" height="${tamanho}">`;
const setaAgendamento = () => `<span class="seta seta-agendamento">${icone('a4da0',16)}${icone('ee4cb',16)}</span>`;
const limpar = texto => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

function tipoAtendimento(inicio, indice = 1) {
  const [nome, descricao, simbolo] = servicos[indice];
  const trocar = ['69c83', 'f6107', 'a215b', '95a6e'][indice];
  return inicio
    ? `<button class="escolher" id="mostrar-servicos">Selecione um tipo de atendimento abaixo ${icone('7d6b9', 16)}</button>`
    : `<a href="#inicio" class="atendimento cor${indice}"><span class="simbolo">${icone(simbolo,20)}</span><span class="rotulo"><b>${nome}</b><small>${descricao}</small></span><span class="seta">${icone(trocar,16)}</span></a>`;
}
function inicio() {
  return '<section class="servicos painel" aria-label="Serviços">' + servicos.map(([nome, descricao, simbolo, seta], i) => {
    const rota = ['#pronto-atendimento', '#especialidade', '#telepsicologia'][i];
    const tag = rota ? 'a' : 'div';
    return `<${tag} ${rota ? `href="${rota}"` : ''} class="servico cor${i}">
      <span class="linha"><span class="simbolo">${icone(simbolo,20)}</span><span class="seta">
        ${icone(seta,16)}${rota ? icone('8b11f',16) : ''}${i === 0 ? icone('e798d',16) : ''}
      </span></span>
      <span class="rotulo"><b>${nome}</b><small>${descricao}</small></span></${tag}>`;
  }).join('') + '</section>';
}
function etapas(atual = 0) {
  return '<ol class="etapas" aria-label="Progresso">' + ['Agendamento','Acesso','Pagamento'].map((nome,i) =>
    `<li ${i === atual ? 'aria-current="step"' : i < atual ? 'class="etapa-concluida"' : ''}>${i ? icone('b87e8',16) : ''}<span>${i < atual ? icone('f39dc',16) : i+1}</span>${nome}</li>`
  ).join('') + '</ol>';
}
function resumo(medico, especialidade, telepsicologia = false, pagamento) {
  const desconto = aplicado;
  return `<aside>
    ${pagamento ? pagamento.resumo : medico ? `<a class="painel especialidade-atual cartao-agendamento" href="#${telepsicologia ? 'telepsicologia' : 'especialidade'}">${especialidade}${setaAgendamento()}</a>` : ''}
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
      <div class="valores"><p>Valor da consulta <strong>R$ 109,90</strong></p>${desconto ? '<p>Cupom de desconto <strong class="desconto">R$ 20,00</strong></p>' : ''}</div>
      <img class="linha-fina" src="assets/29454.svg" alt="">
      <div class="total">Valor total<b>${desconto ? 'R$ 89,90' : 'R$ 109,90'}</b></div>
    </section>
    <div class="painel voltar"><a href="#${pagamento ? pagamento.voltar : medico && !telepsicologia ? 'especialidade' : 'inicio'}">${icone('a5395',14)}${pagamento ? 'Voltar para agendamento' : telepsicologia ? 'Voltar para tipo' : 'Voltar'}</a></div>
  </aside>`;
}
function listaEspecialidades(catalogo, rota) {
  return '<div class="lista">' + catalogo.map(({id,nome,descricao}) =>
    `<a class="opcao" href="#${rota}/${id}" data-busca="${nome} ${descricao}"><span><b>${nome}</b><small>${descricao}</small></span>${icone('2430f',20)}</a>`
  ).join('') + '</div>';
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
      voltar: location.hash.slice(1)
    });
    location.hash = `acesso/${servico}`;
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
  const [rota, id] = location.hash.slice(1).split('/');
  atualizarBotaoPainel(rota);
  if (rota === 'pagamento' || rota === 'conclusao') {
    renderizarPagamentoOuConclusao(rota, id);
    return;
  }
  if (rota === 'acesso') {
    const servico = servicosPagamento.includes(id) ? id : 'agendamento';
    document.title = 'Acesso | Vem Consulta';
    document.body.dataset.tela = 'acesso';
    document.querySelector('#tipo').innerHTML = tipoAtendimento(false, servicosPagamento.indexOf(servico));
    iniciarAcesso(document.querySelector('#fluxo'), consultaParaPagamento(servico).voltar, () => {
      location.hash = `pagamento/${servico}`;
    });
    return;
  }
  const pronto = rota === 'pronto-atendimento';
  if (pronto) {
    document.title = 'Pronto Atendimento | Vem Consulta';
    document.body.dataset.tela = 'pronto-atendimento';
    document.querySelector('#tipo').innerHTML = `<a href="#inicio" class="atendimento cor0"><span class="simbolo">${icone('156b8',20)}</span><span class="rotulo"><b>Pronto Atendimento</b><small>Médico disponível agora</small></span><span class="seta">${icone('69c83',16)}</span></a>`;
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
  document.querySelector('#tipo').innerHTML = tipoAtendimento(principal, telepsicologia ? 2 : 1);
  document.querySelector('#fluxo').innerHTML = principal ? inicio() : `${etapas()}<div class="conteudo">${resumo(medico,nome,telepsicologia)}
    <section class="painel selecao"><div><h2>${medico ? 'Escolha o profissional' : 'Escolha a especialidade'}</h2>
    <p>${medico ? 'Selecione um dia e horário. Os perfis e horários são fictícios.' : 'Selecione uma área para ver os profissionais disponíveis.'}</p></div>
    <label class="buscar">${icone('1bc85',20)}<input type="search" aria-label="Buscar ${medico ? 'profissional' : 'especialidade'}" placeholder="Buscar ${medico ? 'profissional' : 'especialidade'}"></label>
    ${medico ? profissionais.map(cartao).join('') : listaEspecialidades(catalogo, telepsicologia ? 'telepsicologia' : 'medico')}
    <p id="vazio" role="status" hidden>Nenhum resultado encontrado.</p></section></div>`;
  document.querySelectorAll('.profissional').forEach((cartao, indice) => {
    vincularAgenda(cartao, profissionais[indice], telepsicologia ? 'telepsicologia' : 'agendamento');
  });
  document.querySelector('#mostrar-servicos')?.addEventListener('click',()=>document.querySelector('.servicos a').focus());
  document.querySelector('.buscar input')?.addEventListener('input', e => {
    const itens = [...document.querySelectorAll('[data-busca]')];
    itens.forEach(item => item.hidden = !limpar(item.dataset.busca).includes(limpar(e.target.value)));
    document.querySelector('#vazio').hidden = itens.some(item=>!item.hidden);
  });
  const formCupom = document.querySelector('#form-cupom');
  if (formCupom) vincularCupom(formCupom);
}
window.addEventListener('hashchange',()=>{ renderizar(); window.scrollTo(0,0); });
renderizar();
