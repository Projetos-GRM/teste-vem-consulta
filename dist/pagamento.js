const servicosPagamento = ['pronto-atendimento', 'agendamento', 'telepsicologia'];
const codigoPixDemo = 'VEMCONSULTA-PIX-DEMO-SEM-VALOR';
const cartoesDemo = [
  { id: 'visa', final: '4242', validade: '12/2028', bandeira: 'Visa' },
  { id: 'mastercard', final: '8888', validade: '08/2029', bandeira: 'Mastercard' }
];
const precoConsulta = () => aplicado ? 8990 : 10990;
const moedaConsulta = centavos => (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
let consultaEmPagamento;
let ultimaConsultaPaga;

function prepararPagamento(servico, detalhes) {
  consultaEmPagamento = { servico, ...detalhes };
}

function dataConsulta(consulta, comSemana = false) {
  const [ano, mes, dia] = consulta.dia.split('-').map(Number);
  return new Intl.DateTimeFormat('pt-BR', {
    ...(comSemana ? { weekday: 'short' } : {}), day: 'numeric', month: 'long'
  }).format(new Date(ano, mes - 1, dia));
}

function retratoPagamento(consulta) {
  return consulta.foto
    ? `<img class="retrato-pagamento" src="assets/${consulta.foto}.png" alt="">`
    : `<span class="retrato-pagamento retrato-iniciais" aria-hidden="true">${consulta.nome.split(' ').slice(0, 2).map(parte => parte[0]).join('')}</span>`;
}

function resumoPagamento(consulta) {
  if (consulta.triagem) {
    return `<section class="painel resumo-pedido"><h2>Revisão do pronto atendimento</h2>
      <img class="linha-fina" src="assets/6d3aa.svg" alt="">
      <dl>${['Febre', 'Dores', 'Alergias', 'Medicamentos'].map((campo, i) =>
        `<div><dt>${campo}</dt><dd data-triagem-pagamento="${i}"></dd></div>`).join('')}</dl></section>`;
  }
  return `<a class="painel resumo-pedido cartao-agendamento" data-etapa="${consulta.voltar}"><div class="resumo-consulta-titulo">
    <div><h2>${consulta.area}</h2><p>${dataConsulta(consulta, true)} • ${consulta.hora}</p></div>
    ${setaAgendamento()}</div>
    <img class="linha-fina" src="assets/977fc.svg" alt="">
    <div class="resumo-consulta-profissional">${retratoPagamento(consulta)}<div><h3>${consulta.nome}</h3><p>Perfil demonstrativo</p></div></div></a>`;
}

function renderizarPagamentoOuConclusao(rota, id) {
  const servico = servicosPagamento.includes(id) ? id : 'agendamento';
  const fluxo = document.querySelector('#fluxo');
  document.body.dataset.tela = rota;
  document.title = `${rota === 'pagamento' ? 'Pagamento' : 'Consulta confirmada'} | Vem Consulta`;
  document.querySelector('#tipo').innerHTML = tipoAtendimento(servicosPagamento.indexOf(servico), rota === 'pagamento');
  if (rota === 'conclusao') {
    renderizarConclusao(fluxo, ultimaConsultaPaga);
    return;
  }
  iniciarPagamento(fluxo, consultaEmPagamento);
}

const pagamentoMovel = matchMedia('(max-width: 850px)');
function posicionarResumoPagamento() {
  const painel = document.querySelector('#fluxo .painel-pagamento');
  if (!painel) return;
  const conteudo = painel.parentElement;
  const pedido = conteudo.querySelector('.resumo-pedido');
  if (pagamentoMovel.matches) {
    painel.before(pedido);
  } else {
    conteudo.querySelector('.folha-resumo[open]')?.close();
    conteudo.querySelector('aside').prepend(pedido);
  }
}
pagamentoMovel.addEventListener('change', posicionarResumoPagamento);

function abrirResumoMovel(fluxo) {
  const lateral = fluxo.querySelector('.conteudo > aside');
  if (!lateral || !pagamentoMovel.matches) return;
  const folha = document.createElement('dialog');
  folha.className = 'folha-resumo';
  folha.setAttribute('aria-labelledby', 'titulo-resumo');
  folha.innerHTML = `<div class="topo-resumo">
    <h2 id="titulo-resumo">Valores e cupom</h2>
    <button type="button" autofocus aria-label="Fechar valores e cupom">×</button>
  </div>`;
  lateral.before(folha);
  folha.append(lateral);
  folha.querySelector('button').onclick = () => folha.close();
  folha.onclick = evento => {
    if (evento.target === folha && evento.clientY < folha.getBoundingClientRect().top) folha.close();
  };
  folha.onclose = () => folha.replaceWith(lateral);
  folha.showModal();
}

function iniciarPagamento(fluxo, consulta) {
  let metodo = '';
  let cartaoSelecionado = '';
  let novoCartao = false;
  let enviando = false;
  const mensagem = consulta.triagem
    ? 'Escolha como deseja pagar o pronto atendimento'
    : `Escolha como deseja pagar sua consulta com ${consulta.nome}`;
  fluxo.innerHTML = `${etapas(2)}<div class="conteudo">
    ${resumo(false, null, false, { resumo: resumoPagamento(consulta), voltar: consulta.voltar })}
    <section class="painel selecao painel-pagamento" aria-labelledby="titulo-pagamento"></section>
  </div>`;
  fluxo.querySelectorAll('[data-triagem-pagamento]').forEach(campo => {
    campo.textContent = consulta.triagem[campo.dataset.triagemPagamento];
  });
  const painel = fluxo.querySelector('.painel-pagamento');
  posicionarResumoPagamento();
  vincularCupom(fluxo.querySelector('#form-cupom'), () => {
    preencherParcelas(painel.querySelector('[name="parcelas"]'));
    painel.querySelector('.total-movel strong').textContent = moedaConsulta(precoConsulta());
  });

  function preencherParcelas(campo) {
    if (!campo) return;
    const selecionadas = campo.value || '1';
    campo.innerHTML = [1, 2, 3].map(vezes => {
      const parcela = Math.floor(precoConsulta() / vezes);
      const resto = precoConsulta() % vezes;
      const texto = resto
        ? `${resto}x de ${moedaConsulta(parcela + 1)} + ${vezes - resto}x de ${moedaConsulta(parcela)}`
        : `${vezes}x de ${moedaConsulta(parcela)}`;
      return `<option value="${vezes}">${texto}</option>`;
    }).join('');
    campo.value = selecionadas;
  }

  function renderPainel(foco) {
    painel.innerHTML = `<div><h2 id="titulo-pagamento" tabindex="-1">${novoCartao ? 'Cadastrar novo cartão' : 'Pagamento'}</h2>
      <p>${mensagem}</p></div>
      <div class="total-movel"><span aria-live="polite">Total <strong>${moedaConsulta(precoConsulta())}</strong></span>
        <button type="button" data-pagamento="resumo" aria-haspopup="dialog">Valores e cupom</button>
      </div>
      ${novoCartao ? formularioCartao() : `<div class="metodos-pagamento" role="group" aria-label="Forma de pagamento">
        <button type="button" data-metodo="cartao" aria-pressed="${metodo === 'cartao'}">
          ${icone('c558d', 40)}<span><b>Cartão de Crédito</b><small>Em até 3x</small></span>${icone(metodo === 'cartao' ? '7cfc2' : 'ef171', 16)}
        </button>
        <button type="button" data-metodo="pix" aria-pressed="${metodo === 'pix'}">
          <span class="selo-pix">PIX</span><span><b>PIX</b><small>Aprovação imediata</small></span>${icone(metodo === 'pix' ? '7cfc2' : 'ef171', 16)}
        </button></div>
        ${metodo === 'cartao' ? listaCartoes(cartaoSelecionado) : metodo === 'pix' ? telaPix() : ''}`}`;
    preencherParcelas(painel.querySelector('[name="parcelas"]'));
    if (foco) painel.querySelector(foco)?.focus({ preventScroll: true });
  }

  function confirmar(modo, parcelas = 1) {
    if (enviando) return;
    enviando = true;
    ultimaConsultaPaga = { ...consulta, modo, parcelas, valor: precoConsulta() };
    consultaEmPagamento = undefined;
    irParaEtapa('conclusao', true);
  }

  painel.addEventListener('click', async evento => {
    const alvo = evento.target.closest('button');
    if (alvo?.dataset.pagamento === 'resumo') {
      abrirResumoMovel(fluxo);
      return;
    }
    if (!alvo) return;
    if (alvo.dataset.metodo) {
      metodo = alvo.dataset.metodo;
      renderPainel(`[data-metodo="${metodo}"]`);
      return;
    }
    if (alvo.dataset.cartao) {
      cartaoSelecionado = alvo.dataset.cartao;
      renderPainel(`[data-cartao="${cartaoSelecionado}"]`);
      return;
    }
    switch (alvo.dataset.pagamento) {
      case 'novo':
        novoCartao = true;
        renderPainel('#titulo-pagamento');
        break;
      case 'cartoes':
        novoCartao = false;
        metodo = 'cartao';
        renderPainel('[data-metodo="cartao"]');
        break;
      case 'dados':
        const campos = painel.querySelector('.form-cartao').elements;
        campos.numero.value = '4111 1111 1111 1111';
        campos.nome.value = 'PESSOA DEMONSTRAÇÃO';
        campos.validade.value = '12/29';
        campos.cvv.value = '123';
        campos.numero.focus();
        break;
      case 'copiar':
        try {
          await navigator.clipboard.writeText(codigoPixDemo);
          alvo.textContent = 'Código copiado';
        } catch {
          const codigo = painel.querySelector('.codigo-pix');
          codigo.focus();
          codigo.select();
        }
        break;
      case 'pagar':
        const cartao = cartoesDemo.find(item => item.id === cartaoSelecionado);
        if (metodo === 'cartao' && cartao) confirmar('Cartão de Crédito', cartao.parcelas);
        break;
      case 'simular-pix':
        if (metodo === 'pix') confirmar('PIX');
        break;
    }
  });

  painel.addEventListener('submit', evento => {
    evento.preventDefault();
    const campos = evento.target.elements;
    const numero = digitosAcesso(campos.numero.value);
    const mensagem = painel.querySelector('.erro-cartao');
    if (numero !== '4111111111111111' || campos.cvv.value !== '123') {
      mensagem.textContent = 'Use o cartão e o CVV de teste. Selecione Preencher dados de teste.';
      return;
    }
    const id = 'novo-1111';
    const novo = {
      id, final: numero.slice(-4), bandeira: 'Visa', parcelas: Number(campos.parcelas.value),
      validade: campos.validade.value.replace('/', '/20')
    };
    const indice = cartoesDemo.findIndex(item => item.id === id);
    if (indice === -1) cartoesDemo.push(novo);
    else cartoesDemo[indice] = novo;
    cartaoSelecionado = id;
    novoCartao = false;
    renderPainel('[data-cartao="novo-1111"]');
  });
  renderPainel();
}

function listaCartoes(selecionado) {
  return `<img class="linha-fina" src="assets/abcfd.svg" alt="">
    <div class="cartoes-pagamento" role="group" aria-label="Cartões cadastrados">
      ${cartoesDemo.map(cartao => `<button type="button" data-cartao="${cartao.id}" aria-label="${cartao.bandeira} final ${cartao.final}"
        aria-pressed="${selecionado === cartao.id}"><span class="bandeira-cartao bandeira-${cartao.bandeira.toLowerCase()}"><img src="assets/f5878.png" alt=""></span>
        <img class="divisor-cartao" src="assets/205a0.svg" alt="">
        <span><b>•••• &nbsp;${cartao.final}</b><small>Validade ${cartao.validade}</small></span>${icone(selecionado === cartao.id ? '7cfc2' : 'ef171', 16)}</button>`).join('')}
    </div>
    <button class="link-acesso" type="button" data-pagamento="novo">Cadastrar novo cartão</button>
    <button class="acao-acesso" type="button" data-pagamento="pagar" ${selecionado ? '' : 'disabled'}>Fazer pagamento</button>`;
}

function formularioCartao() {
  return `<form class="form-cartao campos-acesso" autocomplete="off">
    <div class="linha-acesso">
      <label>Número do cartão<input name="numero" inputmode="numeric" maxlength="19" placeholder="0000 0000 0000 0000" required></label>
      <label>Nome no cartão<input name="nome" placeholder="Como está no cartão" required></label>
    </div>
    <div class="campos-parcela">
      <label>Validade<input name="validade" maxlength="5" placeholder="MM/AA" pattern="(0[1-9]|1[0-2])/[0-9]{2}" required></label>
      <label>CVV<input name="cvv" inputmode="numeric" placeholder="3 ou 4 dígitos" maxlength="4" pattern="[0-9]{3,4}" required></label>
      <label>Parcelas<select name="parcelas"></select></label>
    </div>
    <div class="ajuda-cartao"><p>Pagamento em até 3x no cartão de crédito.</p>
      <button type="button" class="link-acesso" data-pagamento="dados">Preencher dados de teste</button></div>
    <p class="erro-cartao" role="status"></p>
    <button class="acao-acesso" type="submit">Salvar cartão</button>
    <button type="button" class="link-acesso" data-pagamento="cartoes">Ver cartões cadastrados</button>
  </form>`;
}

function telaPix() {
  return `<img class="linha-fina" src="assets/abcfd.svg" alt="">
    <div class="painel-pix">
      <h3>Agendamento reservado</h3><p>Pagamento pendente</p>
      <p class="instrucoes-pix">QR Code de demonstração. Use o botão abaixo para simular a confirmação do pagamento.</p>
      <img class="qr-pix" src="assets/pix-demo.gif" alt="QR Code de teste, sem dados de cobrança" width="140" height="140">
      <label for="codigo-pix">Código Pix Copia e Cola de demonstração</label>
      <div class="copiar-pix"><input id="codigo-pix" class="codigo-pix" readonly value="${codigoPixDemo}">
        <button type="button" data-pagamento="copiar">Copiar código</button></div>
    </div>
    <button class="acao-acesso" type="button" data-pagamento="simular-pix">Simular pagamento Pix</button>`;
}

function renderizarConclusao(fluxo, consulta) {
  if (consulta.etapaPronto) return renderizarProntoPago(fluxo, consulta);
  const titulo = consulta.triagem ? 'Pronto atendimento confirmado!' : 'Consulta confirmada!';
  const itens = consulta.triagem ? [['Tipo', 'Pronto Atendimento']] : [
    ['Especialidade', consulta.area], ['Data', dataConsulta(consulta)], ['Horário', consulta.hora]
  ];
  itens.push(['Pagamento', consulta.parcelas > 1 ? `${consulta.modo} · ${consulta.parcelas}x` : consulta.modo], ['Valor pago', moedaConsulta(consulta.valor)]);
  fluxo.innerHTML = `<section class="painel conclusao-consulta" aria-labelledby="titulo-conclusao">
    <div class="marca-conclusao">${icone('62e0f', 49)}</div>
    <div class="texto-conclusao"><h2 id="titulo-conclusao">${titulo}</h2>
    <p>${consulta.triagem ? 'Aguarde enquanto estamos confirmando sua posição na fila.' :
      `Sua consulta com <b>${consulta.nome}</b> foi agendada na demonstração.`}</p></div>
    <div class="perfil-conclusao">${consulta.triagem ? icone('156b8', 40) : retratoPagamento(consulta)}
    <div><small>${consulta.triagem ? 'Pronto Atendimento' : consulta.area}</small>
      <h3>${consulta.triagem ? 'Atendimento imediato' : consulta.nome}</h3>
      ${consulta.triagem ? '' : `<p>${dataConsulta(consulta)} às ${consulta.hora}</p>`}</div></div>
    <dl class="detalhes-conclusao">${itens.map(([rotulo, valor], i) =>
      `${i ? '<img class="linha-fina" src="assets/02579.svg" alt="">' : ''}<div><dt>${rotulo}</dt><dd>${valor}</dd></div>`).join('')}</dl>
    ${consulta.triagem
      ? '<span class="carregando-fila" role="progressbar" aria-label="Confirmando sua posição na fila"></span>'
      : '<button class="acao-acesso" type="button" data-abrir-consultas>Ir para minhas consultas</button>'}
  </section>`;
  if (consulta.triagem) {
    transicaoAutomatica = setTimeout(() => {
      consulta.etapaPronto = 'fila';
      atualizarPagina();
    }, 3500);
  }
}

function renderizarProntoPago(fluxo, consulta) {
  function avancar(etapa) {
    consulta.etapaPronto = etapa;
    atualizarPagina();
  }

  if (['fila', 'tcle', 'aguardando-aceite'].includes(consulta.etapaPronto)) {
    document.title = 'Fila de atendimento | Vem Consulta';
    fluxo.innerHTML = `<section class="painel conclusao-consulta fila-atendimento" aria-labelledby="titulo-fila">
      <div class="texto-conclusao" role="status">
        <h2 id="titulo-fila">Você está na fila de atendimento</h2>
        <p>Logo você será atendido</p>
      </div>
      <div class="posicao-fila" aria-label="Sua posição na fila é 1" role="img">
        <strong>#1</strong><span>Sua posição</span>
      </div>
      <button type="button">Cancelar</button>
    </section>`;
    fluxo.querySelector('button').onclick = () => {
      consulta.etapaPronto = 'cancelado';
      irParaEtapa('inicio');
    };
    // Simula a chamada do próximo paciente na demonstração.
    if (consulta.etapaPronto === 'fila') {
      transicaoAutomatica = setTimeout(() => avancar('tcle'), 10000);
    } else {
      mostrarTermo(fluxo, consulta, avancar);
    }
    return;
  }

  if (consulta.etapaPronto === 'cancelado') {
    fluxo.innerHTML = '<section class="painel conclusao-consulta"><h2>Você saiu da fila de atendimento</h2><a data-etapa="inicio">Voltar ao início</a></section>';
    return;
  }

  mostrarSala(fluxo, consulta, avancar);
}

document.addEventListener('click', evento => {
  if (!evento.target.closest('[data-abrir-consultas]')) return;
  const dialogo = document.createElement('dialog');
  dialogo.className = 'dialogo-acesso';
  dialogo.setAttribute('aria-labelledby', 'titulo-minhas-consultas');
  dialogo.innerHTML = `<h2 id="titulo-minhas-consultas">Minhas consultas</h2>
    <p>A tela “Minhas consultas” ainda não foi construída.</p>
    <form method="dialog"><button class="acao-acesso">Fechar</button></form>`;
  document.body.append(dialogo);
  dialogo.addEventListener('close', () => dialogo.remove(), { once: true });
  dialogo.showModal();
});
