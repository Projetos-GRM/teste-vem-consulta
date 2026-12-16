const cpfAcessoDemo = '12345678910';
const cepAcessoDemo = '60160230';
const estadosAcesso = 'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ');

const digitosAcesso = valor => valor.replace(/\D/g, '');
const formatarCpfAcesso = valor => valor
  .replace(/^(\d{3})(\d)/, '$1.$2')
  .replace(/^(\d{3}\.\d{3})(\d)/, '$1.$2')
  .replace(/(\d{3}\.\d{3}\.\d{3})(\d)/, '$1-$2');

const telasAcesso = {
  verificar: ['Verificação de cadastro', 'Precisamos do seu número de documento para verificar seu cadastro.', 'Verificar'],
  login: ['Acesse sua conta', 'Encontramos um cadastro com este CPF. Informe sua senha para continuar a compra.', 'Entrar'],
  pessoal: ['Dados pessoais', 'Preencha suas informações pessoais para continuar', 'Continuar', 1],
  contato: ['Dados de contato', 'Preencha suas informações de contato para continuar', 'Continuar', 2],
  endereco: ['Endereço', 'Preencha suas informações de endereço para continuar', 'Finalizar cadastro', 3]
};

function camposAcesso(tela) {
  const cpf = `<label>CPF<input name="cpf" inputmode="numeric" maxlength="14"
    placeholder="Insira o número do CPF" required ${tela !== 'verificar' ? 'readonly' : ''}></label>`;
  const estados = estadosAcesso.map(uf => `<option value="${uf}">${uf}</option>`).join('');
  switch (tela) {
    case 'verificar': return cpf;
    case 'login': return `${cpf}
      <label>Senha<input name="senha" type="password" placeholder="•••••••••" required></label>
      <button type="button" class="link-acesso link-acesso-esquerda" data-acesso="senha">Esqueceu a senha?</button>`;
    case 'pessoal': return `<label>Nome completo *<input name="nome" placeholder="Digite seu nome completo" required></label>
      ${cpf}
      <label>Data de nascimento *<input name="nascimento" inputmode="numeric" maxlength="10" placeholder="dd/mm/aaaa" required></label>`;
    case 'contato': return `<label>Celular *<input type="tel" name="celular" inputmode="tel" maxlength="15" placeholder="(00) 0 0000-0000" required></label>
      <label>E-mail<input type="email" name="email" placeholder="Digite seu e-mail (opcional)"></label>`;
    case 'endereco': return `
      <div class="buscar-cep"><label>CEP<input name="cep" inputmode="numeric" maxlength="9" placeholder="Número do CEP"></label>
        <button type="button" data-acesso="cep">Buscar</button></div>
      <label>Logradouro *<input name="logradouro" placeholder="Rua, Avenida, etc." required></label>
      <div class="linha-acesso">
        <label>Número *<input name="numero" placeholder="Número da residência" required></label>
        <label>Complemento<input name="complemento" placeholder="Apto, Bloco, etc."></label>
      </div>
      <div class="linha-acesso">
        <label>Bairro<input name="bairro" placeholder="Digite seu bairro"></label>
        <label>Estado *<select name="estado" required><option value="">Selecione um estado</option>${estados}</select></label>
      </div>
      <label>Cidade *<input name="cidade" list="cidades-acesso" placeholder="Selecione sua cidade" required>
        <datalist id="cidades-acesso"><option value="Fortaleza"></datalist></label>
      <label class="termos-acesso"><input type="checkbox" name="termos" required>
        <span>Li e aceito os <button type="button" data-acesso="termos">Termos de Uso e Política de Privacidade</button></span>
      </label>`;
  }
}

function iniciarAcesso(fluxo, voltar, concluir) {
  const avulso = !voltar;
  let nome = '';
  let tela = 'verificar';
  let cpf = '';
  let concluido = false;

  function renderTela(focar = false) {
    const [titulo, descricao, acao, progresso] = telasAcesso[tela];
    fluxo.innerHTML = `<div class="acesso acesso-${tela}">${avulso ? '' : etapas(1)}
      <section class="painel painel-acesso" aria-labelledby="titulo-acesso">
        <form class="form-acesso" autocomplete="off">
          ${progresso ? `<progress value="${progresso}" max="3" aria-label="Progresso do cadastro"></progress>` : ''}
          <div class="titulo-acesso"><h2 id="titulo-acesso" tabindex="-1">${titulo}</h2><p>${descricao}</p></div>
          <div class="campos-acesso">${camposAcesso(tela)}</div>
          <p class="mensagem-acesso" role="status"></p>
          <div class="acoes-form-acesso">
            <button class="acao-acesso" type="submit" disabled>${acao}</button>
            ${avulso && tela === 'verificar' ? '' : tela === 'verificar'
              ? `<a class="acao-acesso-secundaria" href="${location.pathname}" data-etapa="${voltar}">Voltar para o agendamento</a>`
              : '<button type="button" class="acao-acesso-secundaria" data-acesso="outro">Acessar com outro CPF</button>'}
          </div>
        </form>
      </section>
      ${tela === 'endereco' ? `<dialog class="dialogo-acesso" aria-labelledby="titulo-termos">
        <h2 id="titulo-termos">Termos de Uso e Política de Privacidade</h2>
        <p>Esta é uma demonstração local. Use dados fictícios. Os dados do formulário ficam nesta página e não são enviados.</p>
        <form method="dialog"><button class="acao-acesso">Fechar</button></form>
      </dialog>` : ''}
    </div>`;
    const form = fluxo.querySelector('.form-acesso');
    const campos = form.elements;
    const mensagem = form.querySelector('.mensagem-acesso');
    const enviar = form.querySelector('[type="submit"]');
    if (campos.cpf) campos.cpf.value = formatarCpfAcesso(cpf);
    if (focar) form.querySelector('h2').focus({ preventScroll: true });

    function valido() {
      if (tela === 'verificar') return cpf.length === 11 && !/^(\d)\1+$/.test(cpf);
      if (tela === 'login') return campos.senha.value.length > 0;
      if (tela === 'pessoal') {
        const [dia, mes, ano] = campos.nascimento.value.split('/').map(Number);
        const data = new Date(ano, mes - 1, dia);
        return campos.nome.value.trim().split(/\s+/).length >= 2 && data < new Date()
          && data.getDate() === dia && data.getMonth() === mes - 1 && data.getFullYear() === ano;
      }
      if (tela === 'contato') return digitosAcesso(campos.celular.value).length === 11 && campos.email.validity.valid;
      return campos.logradouro.value.trim() && campos.numero.value.trim() && campos.cidade.value.trim()
        && campos.estado.value && campos.termos.checked;
    }

    function atualizarBotao() {
      enviar.disabled = concluido || !valido();
    }

    form.addEventListener('input', evento => {
      if (evento.target === campos.cpf && tela === 'verificar') {
        cpf = digitosAcesso(campos.cpf.value).slice(0, 11);
        campos.cpf.value = formatarCpfAcesso(cpf);
      }
      if (evento.target === campos.nascimento) {
        campos.nascimento.value = digitosAcesso(campos.nascimento.value).slice(0, 8)
          .replace(/^(\d{2})(\d)/, '$1/$2').replace(/^(\d{2}\/\d{2})(\d)/, '$1/$2');
      }
      if (evento.target === campos.cep) {
        campos.cep.value = digitosAcesso(campos.cep.value).slice(0, 8).replace(/^(\d{5})(\d)/, '$1-$2');
      }
      if (!concluido) mensagem.textContent = '';
      atualizarBotao();
    });

    form.addEventListener('submit', evento => {
      evento.preventDefault();
      if (concluido || !valido()) return;
      if (tela === 'login' && campos.senha.value !== 'demo2026') {
        mensagem.textContent = 'Senha incorreta. Use a senha de demonstração.';
        return;
      }
      if (tela === 'pessoal') nome = campos.nome.value.trim();
      if (tela === 'login' || tela === 'endereco') {
        registrarConta(nome || 'Usuário de demonstração', cpf);
        concluido = true;
        if (campos.senha) campos.senha.value = '';
        concluir();
        return;
      }
      tela = { verificar: cpf === cpfAcessoDemo ? 'login' : 'pessoal', pessoal: 'contato', contato: 'endereco' }[tela];
      renderTela(true);
    });

    form.addEventListener('click', evento => {
      switch (evento.target.closest('[data-acesso]')?.dataset.acesso) {
        case 'outro':
          cpf = '';
          concluido = false;
          tela = 'verificar';
          renderTela(true);
          break;
        case 'senha':
          mensagem.textContent = 'Na demonstração, use a senha demo2026.';
          break;
        case 'cep':
          if (digitosAcesso(campos.cep.value) !== cepAcessoDemo) {
            mensagem.textContent = 'CEP indisponível na demonstração. Preencha o endereço manualmente.';
            break;
          }
          campos.logradouro.value = 'Rua de Exemplo';
          campos.bairro.value = 'Aldeota';
          campos.estado.value = 'CE';
          campos.cidade.value = 'Fortaleza';
          mensagem.textContent = '';
          atualizarBotao();
          campos.numero.focus();
          break;
        case 'termos':
          fluxo.querySelector('dialog').showModal();
          break;
      }
    });
    atualizarBotao();
  }

  renderTela(true);
}
