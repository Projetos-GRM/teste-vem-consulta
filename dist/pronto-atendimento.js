const perguntasTriagem = {
  febre: { titulo: 'Já teve febre recentemente?', proxima: 'dores' },
  dores: { titulo: 'Está sentindo alguma dor?', proxima: 'alergias' },
  alergias: { titulo: 'Possui alguma alergia?', proxima: 'medicamentos', detalhe: 'detalheAlergias' },
  detalheAlergias: {
    titulo: 'Quais alergias você possui?',
    placeholder: 'Quais alergias...',
    anterior: 'alergias',
    proxima: 'medicamentos',
    acao: 'Continuar'
  },
  medicamentos: {
    titulo: 'Toma algum medicamento contínuo?',
    proxima: 'revisao',
    detalhe: 'detalheMedicamentos'
  },
  detalheMedicamentos: {
    titulo: 'Quais medicamentos contínuos?',
    placeholder: 'Quais medicamentos e horários...',
    anterior: 'medicamentos',
    proxima: 'revisao',
    acao: 'Revisar'
  }
};

function iniciarTriagem(painel) {
  const respostas = {};
  let etapa = 'febre';

  function transicao(proxima) {
    etapa = proxima;
    renderizarTriagem();
    painel.querySelector('#titulo-triagem').focus({ preventScroll: true });
  }

  function renderizarTriagem() {
    const revisao = etapa === 'revisao';
    const pergunta = perguntasTriagem[etapa];
    const texto = pergunta?.placeholder;
    const titulo = revisao ? 'Confirmar solicitação' : pergunta.titulo;
    const tipo = document.querySelector('#tipo');
    tipo.querySelector('.simbolo').innerHTML = icone(revisao ? '642ed' : '156b8', 20);
    tipo.querySelector('.seta').innerHTML = icone(revisao ? 'ac6d3' : '69c83', 16);
    painel.innerHTML = `
      <div class="triagem ${revisao ? 'revisao-triagem' : ''}" data-etapa="${etapa}">
        <div class="etiqueta-triagem">
          <span>${icone(revisao ? '3fa39' : '08e34', 20)}</span>
          ${revisao ? 'Revisão' : 'Triagem Médica'}
        </div>
        <h2 id="titulo-triagem" tabindex="-1">${titulo}</h2>
        ${revisao ? `
          <dl class="resumo-triagem">
            <div><dt>Febre:</dt> <dd data-resposta="febre"></dd></div>
            <div><dt>Dores:</dt> <dd data-resposta="dores"></dd></div>
            <div><dt>Alergias:</dt> <dd data-resposta="alergias"></dd></div>
            <div><dt>Medicamentos:</dt> <dd data-resposta="medicamentos"></dd></div>
          </dl>
          <div class="acoes-triagem">
            <button type="button" data-acao="editar">Voltar e editar</button>
            <button type="button" class="botao-triagem" data-acao="solicitar">Solicitar médico</button>
          </div>
          ` : texto ? `
          <form class="detalhe-triagem">
            <textarea aria-labelledby="titulo-triagem" placeholder="${texto}" maxlength="1000"></textarea>
            <div class="acoes-triagem">
              <button type="button" data-acao="voltar">Voltar</button>
              <button class="botao-triagem" type="submit">${pergunta.acao}</button>
            </div>
          </form>` : `
          <div class="acoes-triagem">
            <button type="button" data-acao="nao">Não</button>
            <button type="button" class="botao-triagem" data-acao="sim">Sim</button>
          </div>`}
        ${revisao ? '' : '<button class="pular-triagem" type="button" data-acao="pular">Pular todas as perguntas</button>'}
      </div>`;
    if (revisao) {
      const detalhes = {
        alergias: respostas.detalheAlergias,
        medicamentos: respostas.detalheMedicamentos
      };
      painel.querySelectorAll('[data-resposta]').forEach(item => {
        const chave = item.dataset.resposta;
        item.textContent = detalhes[chave] || respostas[chave] || 'Não informado';
      });
    }
    if (texto) painel.querySelector('textarea').value = respostas[etapa] ?? '';
  }

  painel.addEventListener('submit', evento => {
    evento.preventDefault();
    respostas[etapa] = evento.target.querySelector('textarea').value.trim();
    transicao(perguntasTriagem[etapa].proxima);
  });

  painel.addEventListener('click', evento => {
    const botao = evento.target.closest('[data-acao]');
    if (!botao) return;
    const pergunta = perguntasTriagem[etapa];
    switch (botao.dataset.acao) {
      case 'sim':
        respostas[etapa] = 'Sim';
        transicao(pergunta.detalhe ?? pergunta.proxima);
        break;
      case 'nao':
        respostas[etapa] = 'Não';
        if (pergunta.detalhe) delete respostas[pergunta.detalhe];
        transicao(pergunta.proxima);
        break;
      case 'voltar':
        respostas[etapa] = painel.querySelector('textarea').value.trim();
        transicao(pergunta.anterior);
        break;
      case 'editar':
        transicao('febre');
        break;
      case 'pular':
        for (const chave of Object.keys(respostas)) delete respostas[chave];
        transicao('revisao');
        break;
      case 'solicitar':
        prepararPagamento('pronto-atendimento', {
          triagem: [...painel.querySelectorAll('[data-resposta]')].map(campo => campo.textContent),
          voltar: 'pronto-atendimento'
        });
        location.hash = 'acesso/pronto-atendimento';
        break;
    }
  });

  renderizarTriagem();
}
