const menuConta = document.querySelector('#menu-conta');
const loginConta = document.querySelector('#login-conta');
const conteudoLogin = document.querySelector('#conteudo-login');
const acessarDesktop = document.querySelector('.acessar-desktop');
const chaveConta = 'vemconsulta.conta.demo';

function contaAtual() {
  return JSON.parse(sessionStorage.getItem(chaveConta));
}

function atualizarConta() {
  const conta = contaAtual();
  acessarDesktop.textContent = conta ? 'Minha conta' : 'Acessar';
  menuConta.querySelector('.dados-conta').hidden = !conta;
  menuConta.querySelector('.dados-conta b').textContent = conta?.nome || '';
  menuConta.querySelector('.dados-conta small').textContent = conta ? 'CPF final ' + conta.final : '';
  menuConta.querySelector('#abrir-login').hidden = !!conta;
  menuConta.querySelector('#sair-conta').hidden = !conta;
  menuConta.querySelector('[data-abrir-consultas]').hidden = !conta;
}

function registrarConta(nome, cpf) {
  sessionStorage.setItem(chaveConta, JSON.stringify({ nome, final: cpf.slice(-2) }));
  atualizarConta();
}

function abrirLogin() {
  menuConta.close();
  iniciarAcesso(conteudoLogin, null, () => {
    loginConta.close();
    if (document.body.dataset.tela === 'acesso') atualizarPagina();
    else menuConta.showModal();
  });
  loginConta.showModal();
  conteudoLogin.querySelector('input').focus();
}

loginConta.addEventListener('close', () => conteudoLogin.replaceChildren());
document.querySelector('.perfil-mobile').addEventListener('click', () => menuConta.showModal());
acessarDesktop.addEventListener('click', () => contaAtual() ? menuConta.showModal() : abrirLogin());
menuConta.querySelector('#abrir-login').addEventListener('click', abrirLogin);
menuConta.querySelector('[data-abrir-consultas]').addEventListener('click', () => menuConta.close());
menuConta.querySelector('#sair-conta').addEventListener('click', () => {
  sessionStorage.removeItem(chaveConta);
  menuConta.close();
  location.replace('/');
});
window.addEventListener('pageshow', atualizarConta);
atualizarConta();
