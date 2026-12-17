// Fluxo demonstrativo. Mensagens e avaliação ficam apenas na consulta em memória.
const medico = 'Rafael Monteiro Lins';
const desenhosConsulta = {
  "x": "M18 6 6 18M6 6l12 12",
  "clip": "m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.4 3.4 0 0 1 5 5l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4L16 7.2",
  "send": "m4 12 16-8-6 16-2-7z",
  "mic": "M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3",
  "micoff": "M3 3l18 18M9 9v3a3 3 0 0 0 5 2M15 9V6a3 3 0 0 0-6-.5M5 11a7 7 0 0 0 11 5.5M19 11a7 7 0 0 1-.7 3M12 18v3",
  "cam": "M3 7h12v10H3zM15 10l6-3v10l-6-3",
  "camoff": "M3 3l18 18M15 10l6-3v10l-6-3M7 7h8v8M3 7v10h12",
  "gear": "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 7.2 19.7l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3.2 14H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.3 7.2l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 3.2V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.8 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 20.8 10H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z",
  "hang": "M3 14.5c5-5 13-5 18 0l-2.3 2.3-3.2-1.6v-3a12 12 0 0 0-7 0v3l-3.2 1.6z",
  "gauge": "M12 14l4-4M4 18a9 9 0 1 1 16 0",
  "check": "M5 12.5l4.5 4.5L19 7.5",
  "ck2": "M2 12.5l4 4 8-9M10 15.5l1 1 8-9",
  "note": "M15 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM9 12h6M9 16h6",
  "user": "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
  "info": "M12 22a10 10 0 1 1 0-20 10 10 0 1 1 0 20M12 11v6M12 7v.1"
};

function simbolo(nome, tamanho = 22) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" width="${tamanho}" height="${tamanho}" fill="none"
    stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
    <path d="${desenhosConsulta[nome]}"/></svg>`;
}

function mostrarTermo(fluxo, consulta, avancar) {
  document.title = 'TCLE | Vem Consulta';
  const fila = fluxo.querySelector('.fila-atendimento');
  fila.classList.add('sala');
  if (consulta.etapaPronto === 'aguardando-aceite') {
    fila.querySelector('p').textContent = 'Aceite o termo para iniciar o atendimento';
    const abrir = document.createElement('button');
    abrir.className = 'bgo';
    abrir.textContent = 'Ler e aceitar o termo de consentimento';
    abrir.onclick = () => avancar('tcle');
    fila.append(abrir);
    return;
  }
  const modal = document.createElement('dialog');
  modal.className = 'termo';
  modal.setAttribute('aria-labelledby', 'titulo-termo');
  modal.innerHTML = `<div class="tcle">
    <div class="topo-termo"><h3 id="titulo-termo">TCLE - Consulta médica por Telemedicina</h3>
      <button aria-label="Fechar">${simbolo('x', 16)}</button></div>
    <div class="tb-body" tabindex="0" autofocus>
      <p><b>TERMO DE CONSENTIMENTO LIVRE E ESCLARECIDO PARA TELECONSULTA MÉDICA</b><br/>Em observância à <b>Lei nº 14.510/2022</b> e à <b>Resolução CFM nº 2.314/2022</b>, o presente Termo visa <b>informar e obter o consentimento do paciente para a utilização da telemedicina</b>, na <b>modalidade de teleconsulta.</b> O atendimento é <b>mediado por tecnologias digitais de informação e comunicação (TDICs),</b> por meio da plataforma <b>VEM CONSULTA</b>. A <b>leitura integral e o preenchimento deste documento são OBRIGATÓRIOS</b>, assegurando que todas as informações e esclarecimentos necessários sejam prestados de forma adequada antes da realização do atendimento.<br/>
   <b>MÉDICO:</b> ${medico}, 00000/AL, Av. Exemplo, 1000 – Centro – Maceió/AL – CEP 57000-000.<br/>
   <b>PACIENTE:</b> Mariana Alves Ribeiro, 000.000.000-00, Rua das Acácias, 100 – Centro – Maceió/AL.</p>
   <p><b>1. DA TELECONSULTA.</b> Declaro estar ciente de que a teleconsulta é realizada a distância, sem exame físico presencial, e que o médico poderá, a seu critério, indicar atendimento presencial quando julgar necessário.</p>
   <p><b>2. DA PRIVACIDADE.</b> As informações compartilhadas serão tratadas com sigilo, nos termos do Código de Ética Médica e da Lei Geral de Proteção de Dados (Lei nº 13.709/2018), e registradas em prontuário eletrônico.</p>
   <p><b>3. DAS LIMITAÇÕES.</b> Estou ciente de que falhas de conexão podem interromper o atendimento e de que, em situações de urgência grave, devo procurar o serviço de emergência mais próximo.</p>
   <p><b>4. DO CONSENTIMENTO.</b> Após a leitura integral deste termo, declaro que compreendi as informações e consinto, de forma livre e esclarecida, com a realização da teleconsulta.</p>
      <p class="aviso">Dados de médico e paciente fictícios. Itens 1 a 4 resumidos para a demonstração.</p>
    </div>
    <footer><small>Role até o fim para aceitar</small>
      <button class="bp" disabled>Aceitar termos</button><button class="bp">Fechar</button>
    </footer>
  </div>`;
  fila.append(modal);
  const [fechar, aceitar, voltar] = modal.querySelectorAll('button');
  fechar.onclick = voltar.onclick = () => modal.close();
  modal.onclose = () => {
    if (modal.isConnected) avancar(modal.returnValue === 'aceitar' ? 'chat' : 'aguardando-aceite');
  };
  aceitar.onclick = () => modal.close('aceitar');
  const corpo = modal.querySelector('.tb-body');
  function verificarLeitura() {
    if (corpo.scrollTop + corpo.clientHeight >= corpo.scrollHeight - 24) {
      aceitar.disabled = false;
      modal.querySelector('small').hidden = true;
    }
  }
  corpo.onscroll = verificarLeitura;
  modal.showModal();
  verificarLeitura();
}

function mostrarSala(fluxo, consulta, avancar) {
  const etapa = consulta.etapaPronto;
  const titulos = { chat: 'Chat da Consulta', video: 'Videochamada', fim: 'Consulta encerrada',
    avaliacao: 'Avaliação da consulta', obrigado: 'Obrigado!' };
  document.title = titulos[etapa] + ' | Vem Consulta';
  fluxo.innerHTML = `<section class="sala" aria-label="${titulos[etapa]}"></section>`;
  const sala = fluxo.firstElementChild;
  const estado = consulta.sala ??= { mensagens: [], mic: true, cam: true, qualidade: 'Alta' };
  if (etapa === 'avaliacao' || etapa === 'obrigado') {
    mostrarAvaliacao(sala, consulta, avancar);
    return;
  }
  sala.classList.add('em-consulta');
  if (etapa === 'fim') {
    sala.innerHTML = `<div class="call"><div class="ended">
      <button class="x" aria-label="Fechar">${simbolo('x')}</button>
      <p>A reunião foi encerrada</p><button class="ok">OK</button></div></div>`;
    sala.querySelectorAll('button').forEach(botao => botao.onclick = () => avancar('avaliacao'));
    return;
  }
  sala.innerHTML = `<div class="ctabs">
    ${estado.ativa ? '<button class="ctab" data-aba="video">Videochamada</button>' : ''}
    <button class="ctab" data-aba="chat">Chat</button>
    ${estado.ativa ? `<button class="vbtn" aria-label="Alternar videochamada" data-aba="${etapa === 'chat' ? 'video' : 'chat'}">${simbolo('cam',18)}</button>` : ''}
  </div>`;
  sala.querySelectorAll('[data-aba]').forEach(botao => {
    if (botao.dataset.aba === etapa) {
      botao.classList.add('act');
      botao.setAttribute('aria-current', 'page');
    } else botao.onclick = () => avancar(botao.dataset.aba);
  });
  if (etapa === 'chat') mostrarChat(sala, estado, avancar);
  else mostrarVideo(sala, estado, avancar);
}

function mostrarChat(sala, estado, avancar) {
  sala.insertAdjacentHTML('beforeend', `<div class="chat">
    <div class="chat-h">${simbolo('note',18)}<b>Chat da Consulta</b>
      <button class="ib" aria-label="Solicitar videochamada">${simbolo('cam')}</button>
      <button class="ib" aria-label="Informações">${simbolo('info')}</button>
    </div>
    <div class="msgs" role="log" aria-label="Mensagens"></div>
    <form class="chat-in">
      <label class="clip">${simbolo('clip')}<input type="file" aria-label="Anexar arquivo"></label>
      <div class="pill"><input type="text" aria-label="Mensagem" placeholder="Escreva sua mensagem..." autocomplete="off">
        <button class="send" disabled aria-label="Enviar">${simbolo('send',17)}</button></div>
    </form>
    <dialog class="convite" aria-labelledby="titulo-convite"></dialog>
  </div>`);
  const mensagens = sala.querySelector('.msgs');
  const modal = sala.querySelector('dialog');
  const [camera, info] = sala.querySelectorAll('.ib');
  const campo = sala.querySelector('.pill input');
  const enviar = sala.querySelector('.send');
  const anexo = sala.querySelector('.clip input');

  function exibir({ texto, paciente, hora }) {
    const item = document.createElement('div');
    item.className = paciente ? 'm me' : 'm';
    item.innerHTML = '<div class="bb"></div><div class="mt"></div>';
    item.firstChild.textContent = texto;
    item.lastChild.textContent = (paciente ? 'Você' : 'Dr. ' + medico) + ' · ' + hora;
    if (paciente) item.lastChild.insertAdjacentHTML('beforeend', simbolo('ck2',13));
    mensagens.append(item);
    mensagens.scrollTop = mensagens.scrollHeight;
  }
  function adicionar(texto, paciente = false) {
    const hora = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const mensagem = { texto, paciente, hora };
    estado.mensagens.push(mensagem);
    exibir(mensagem);
  }
  estado.mensagens.forEach(exibir);
  function dialogo(titulo, texto, sim, nao, concluir) {
    modal.innerHTML = `<form method="dialog">${simbolo(nao ? 'cam' : 'info',30)}
      <h2 id="titulo-convite">${titulo}</h2><p>${texto}</p>
      <div><button class="bp" value="sim">${sim}</button>
        ${nao ? `<button class="bp" value="nao">${nao}</button>` : ''}</div></form>`;
    modal.returnValue = '';
    modal.onclose = () => concluir?.(modal.returnValue === 'sim');
    modal.showModal();
  }
  function receber() {
    if (modal.open) {
      transicaoAutomatica = setTimeout(receber, 500);
      return;
    }
    camera.disabled = false;
    dialogo('Solicitação de videochamada', 'Aceitar videochamada', 'Sim', 'Não', aceitou => {
      if (!aceitou) return adicionar('Tudo bem. Quando quiser, solicite a videochamada pelo ícone de câmera.');
      estado.ativa = true;
      avancar('video');
    });
  }
  camera.onclick = () => {
    if (estado.ativa) return avancar('video');
    dialogo('Videochamada', 'Solicitar videochamada', 'Confirmar', 'Cancelar', confirmou => {
      if (!confirmou) return;
      clearTimeout(transicaoAutomatica);
      camera.disabled = true;
      const aviso = document.createElement('p');
      aviso.setAttribute('role','status');
      aviso.textContent = 'Solicitação enviada com sucesso';
      mensagens.append(aviso);
      mensagens.scrollTop = mensagens.scrollHeight;
      transicaoAutomatica = setTimeout(() => { aviso.remove(); receber(); }, 3200);
    });
  };
  info.onclick = () => dialogo('Informações da consulta', `Dr. ${medico} · CRM 00000/AL · Clínica médica. Dados fictícios.`, 'Fechar');

  function atualizarEnvio() {
    estado.rascunho = campo.value;
    enviar.disabled = !campo.value.trim();
    enviar.classList.toggle('ok', !enviar.disabled);
  }
  campo.value = estado.rascunho || '';
  campo.oninput = atualizarEnvio;
  atualizarEnvio();
  function responder(texto) {
    setTimeout(() => {
      if (sala.isConnected && !estado.ativa) adicionar(texto);
    }, 1500);
  }
  sala.querySelector('form').onsubmit = evento => {
    evento.preventDefault();
    if (!campo.value.trim()) return;
    adicionar(campo.value.trim(), true);
    campo.value = '';
    atualizarEnvio();
    campo.focus();
    if (!estado.ativa) responder('Entendi. Vamos conversar melhor pela videochamada.');
  };
  anexo.onchange = () => {
    if (!anexo.files.length) return;
    adicionar('📎 ' + anexo.files[0].name, true);
    anexo.value = '';
    responder('Recebi o arquivo, obrigado.');
  };
  if (!estado.ativa) {
    if (!estado.mensagens.length) {
      const hora = new Date().getHours();
      adicionar(hora < 12 ? 'Bom dia!' : hora < 18 ? 'Boa tarde!' : 'Boa noite!');
    }
    transicaoAutomatica = setTimeout(() => {
      adicionar('Em instantes, te envio a solicitação para videochamada.');
      transicaoAutomatica = setTimeout(() => {
        adicionar('Estou aguardando carregar o sistema de registros.');
        transicaoAutomatica = setTimeout(receber, 5200);
      }, 4200);
    }, 9000);
  }
}

function mostrarVideo(sala, estado, avancar) {
  const qualidades = ['Alta', 'Padrão', 'Baixa (economia de dados)'];
  sala.insertAdjacentHTML('beforeend', `<div class="call">
    <div class="call-top"><img src="assets/logo-vem.svg" alt="Vem Consulta" width="116">
      <button class="gauge" aria-label="Qualidade da conexão" aria-expanded="false">${simbolo('gauge',18)}</button></div>
    <div class="stats" hidden>Conexão: <b>boa</b><br>Resolução: <span></span><br>Taxa de quadros: 30 fps<br>Perda de pacotes: 0%</div>
    <div class="feed"><div class="avatar">RM</div><div class="who">${medico}</div></div>
    <div class="self"></div>
    <div class="ctrls">
      <button class="cb" aria-label="Microfone"></button>
      <button class="cb" aria-label="Câmera"></button>
      <button class="cb" aria-label="Configurações">${simbolo('gear')}</button>
      <button class="cb end" aria-label="Encerrar">${simbolo('hang',26)}</button>
    </div>
    <dialog class="sheet" aria-label="Qualidade de vídeo"><form method="dialog">
      <h5>Qualidade de vídeo</h5>
      ${qualidades.map(q => `<label>${q}<input type="radio" name="qualidade" value="${q}" ${estado.qualidade === q ? 'checked' : ''}></label>`).join('')}
      <button class="ok">Concluído</button></form></dialog>
  </div>`);
  const [mic, cam, config, encerrar] = sala.querySelectorAll('.cb');
  const previa = sala.querySelector('.self');
  const stats = sala.querySelector('.stats');
  const conexao = sala.querySelector('.gauge');
  const opcoes = sala.querySelector('.sheet');
  function atualizar() {
    for (const [controle, nome] of [[mic,'mic'], [cam,'cam']]) {
      controle.classList.toggle('off', !estado[nome]);
      controle.setAttribute('aria-pressed', estado[nome]);
      controle.innerHTML = simbolo(estado[nome] ? nome : nome + 'off');
    }
    previa.classList.toggle('off', !estado.cam);
    previa.innerHTML = estado.cam ? `<div><div class="me-ic">${simbolo('user',26)}</div>Você</div>`
      : `<div>${simbolo('camoff')}<br>Câmera desligada</div>`;
    stats.querySelector('span').textContent = ['720p','480p','360p'][qualidades.indexOf(estado.qualidade)];
  }
  atualizar();
  mic.onclick = () => { estado.mic = !estado.mic; atualizar(); };
  cam.onclick = () => { estado.cam = !estado.cam; atualizar(); };
  conexao.onclick = () => {
    stats.hidden = !stats.hidden;
    conexao.setAttribute('aria-expanded', !stats.hidden);
  };
  config.onclick = () => opcoes.showModal();
  opcoes.onchange = evento => { estado.qualidade = evento.target.value; atualizar(); };
  encerrar.onclick = () => { estado.ativa = false; avancar('fim'); };
}

function mostrarAvaliacao(sala, consulta, avancar) {
  if (consulta.etapaPronto === 'obrigado') {
    sala.innerHTML = `<div class="thx"><div class="rcard" role="status">
      <div class="check">${simbolo('check',44)}</div><h2>Obrigado!</h2>
      <p>A sua opinião nos ajuda a melhorar cada vez mais.</p>
      <button class="bgreen">Voltar para o início</button></div></div>`;
    sala.querySelector('button').onclick = () => irParaEtapa('inicio');
    return;
  }
  sala.innerHTML = `<form class="rcard">
    <h2>Como foi sua consulta?</h2>
    <p>Nos ajude a melhorar nossos atendimentos. De 0 a 10, qual a chance de você nos indicar?</p>
    <div class="nps" role="group" aria-label="Nota de 0 a 10">
      ${Array.from({ length: 11 }, (_, nota) => `<button type="button" aria-pressed="false" class="${nota <= 6 ? 'lo' : nota <= 8 ? 'mid' : 'hi'}">${nota}</button>`).join('')}
    </div>
    <textarea class="cmt" aria-label="Comentário opcional" placeholder="Deixe um comentário (opcional)"></textarea>
    <button class="bgreen" disabled>Enviar Avaliação</button>
    <button type="button" class="bgo">Pular</button></form>`;
  const notas = sala.querySelector('.nps');
  let nota;
  notas.onclick = evento => {
    if (!evento.target.matches('button')) return;
    nota = Number(evento.target.textContent);
    notas.classList.add('dim');
    for (const botao of notas.children) {
      botao.classList.toggle('sel', botao === evento.target);
      botao.setAttribute('aria-pressed', botao === evento.target);
    }
    sala.querySelector('.bgreen').disabled = false;
  };
  sala.querySelector('.bgo').onclick = () => irParaEtapa('inicio');
  sala.querySelector('form').onsubmit = evento => {
    evento.preventDefault();
    if (nota === undefined) return;
    consulta.avaliacao = { nota, comentario: sala.querySelector('textarea').value.trim() };
    avancar('obrigado');
  };
}
