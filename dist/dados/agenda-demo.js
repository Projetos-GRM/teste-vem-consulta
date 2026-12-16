const especialidades = [
  {
    id: 'clinico-geral',
    nome: 'Clínico Geral',
    descricao: 'Cuidados primários e visão integrada do paciente.',
    perfis: [
      ['Rafael Nogueira', 'Avaliação inicial de sintomas e consultas de rotina.'],
      ['Marina Azevedo', 'Prevenção, revisão de exames e acompanhamento geral.']
    ]
  },
  {
    id: 'alergia-e-imunologia',
    nome: 'Alergia e Imunologia',
    descricao: 'Avaliação de alergias respiratórias, cutâneas e alimentares.',
    perfis: [
      ['Beatriz Lima', 'Acompanhamento de rinite alérgica e alergias respiratórias.'],
      ['Eduardo Rocha', 'Avaliação de urticária e suspeitas de alergia alimentar.']
    ]
  },
  {
    id: 'angiologia',
    nome: 'Angiologia',
    descricao: 'Avaliação da circulação e da saúde vascular.',
    perfis: [
      ['Fernanda Queiroz', 'Avaliação de varizes e desconforto nas pernas.'],
      ['Lucas Barreto', 'Acompanhamento de queixas de circulação e inchaço.']
    ]
  },
  {
    id: 'cardiologia',
    nome: 'Cardiologia',
    descricao: 'Saúde do coração e acompanhamento da pressão arterial.',
    perfis: [
      ['Alexandre Senna', 'Prevenção cardiovascular e acompanhamento da hipertensão.'],
      ['Carla Mendes', 'Avaliação cardíaca e revisão de exames cardiológicos.']
    ]
  },
  {
    id: 'clinica-medica',
    nome: 'Clínica Médica',
    descricao: 'Acompanhamento da saúde do adulto e de condições crônicas.',
    perfis: [
      ['Pedro Sampaio', 'Acompanhamento de condições crônicas em adultos.'],
      ['Helena Vieira', 'Avaliação clínica de sintomas persistentes e revisão de exames.']
    ]
  },
  {
    id: 'dermatologia',
    nome: 'Dermatologia',
    descricao: 'Cuidados com a pele, o cabelo e as unhas.',
    perfis: [
      ['Camila Duarte', 'Avaliação de acne, dermatites e outras queixas de pele.'],
      ['Bruno Tavares', 'Acompanhamento de queixas de couro cabeludo e unhas.']
    ]
  },
  {
    id: 'endocrinologia-e-metabologia',
    nome: 'Endocrinologia e Metabologia',
    descricao: 'Acompanhamento de alterações hormonais e metabólicas.',
    perfis: [
      ['Patrícia Reis', 'Acompanhamento de diabetes e alterações da glicemia.'],
      ['André Pimenta', 'Avaliação de alterações da tireoide e do metabolismo.']
    ]
  },
  {
    id: 'gastroenterologia',
    nome: 'Gastroenterologia',
    descricao: 'Saúde digestiva e avaliação de sintomas gastrointestinais.',
    perfis: [
      ['Juliana Farias', 'Avaliação de refluxo e desconforto abdominal.'],
      ['Marcelo Brito', 'Acompanhamento de alterações intestinais persistentes.']
    ]
  }
];

// Cada opção adicional inclui um perfil fictício com agenda própria.
const especialidadesAdicionais = [
  ['genetica-medica', 'Genética Médica', 'Doenças hereditárias e histórico familiar.', 'Bruna Moraes'],
  ['geriatria', 'Geriatria', 'Saúde e autonomia da pessoa idosa.', 'Jorge Castro'],
  ['ginecologia', 'Ginecologia', 'Saúde íntima, ciclo menstrual e menopausa.', 'Ana Viana'],
  ['hematologia', 'Hematologia', 'Anemia e outras alterações do sangue.', 'Pedro Simões'],
  ['infectologia', 'Infectologia', 'Avaliação e acompanhamento de infecções.', 'Lara Duarte'],
  ['mastologia', 'Mastologia', 'Saúde das mamas e avaliação de exames.', 'Luana Martins'],
  ['medicina-de-familia', 'Medicina de Família e Comunidade', 'Acompanhamento da saúde de toda a família.', 'Caio Valente'],
  ['medicina-do-esporte', 'Medicina do Esporte', 'Saúde e prática de atividades físicas.', 'Igor Ferreira'],
  ['medicina-do-sono', 'Medicina do Sono', 'Insônia, ronco e sono durante o dia.', 'Elisa Andrade'],
  ['nefrologia', 'Nefrologia', 'Saúde dos rins e alterações nos exames de urina.', 'Otávio Teles'],
  ['neurologia', 'Neurologia', 'Dores de cabeça, memória e sistema nervoso.', 'Lígia Matos'],
  ['obstetricia', 'Obstetrícia', 'Acompanhamento da gestação e do pós-parto.', 'Marta Siqueira'],
  ['oftalmologia', 'Oftalmologia', 'Saúde dos olhos e alterações da visão.', 'Fábio Santana'],
  ['oncologia-clinica', 'Oncologia Clínica', 'Acompanhamento de pessoas com câncer.', 'Sofia Braga'],
  ['ortopedia', 'Ortopedia e Traumatologia', 'Cuidados com ossos, articulações e músculos.', 'Caio Freitas'],
  ['otorrinolaringologia', 'Otorrinolaringologia', 'Cuidados com ouvido, nariz e garganta.', 'Iara Monteiro'],
  ['pediatria', 'Pediatria', 'Saúde e desenvolvimento de crianças e adolescentes.', 'Júlia Torres'],
  ['pneumologia', 'Pneumologia', 'Tosse, asma e saúde dos pulmões.', 'Daniel Paiva'],
  ['psiquiatria', 'Psiquiatria', 'Saúde mental, ansiedade e alterações de humor.', 'Laura Cunha'],
  ['reumatologia', 'Reumatologia', 'Dores nas juntas e doenças autoimunes.', 'Rita Almeida'],
  ['urologia', 'Urologia', 'Saúde da próstata, bexiga e vias urinárias.', 'Mateus Melo']
];
for (const [id, nome, descricao, profissional] of especialidadesAdicionais) {
  especialidades.push({ id, nome, descricao, perfis: [[profissional, descricao]] });
}

const turnosDemo = [
  ['08:30', '09:00', '10:30'],
  ['10:00', '11:00', '11:30'],
  ['13:30', '14:00', '15:30'],
  ['15:00', '16:00', '16:30']
];

const especialidadesTelepsicologia = [
  {
    id: 'psicologia',
    nome: 'Psicologia',
    descricao: 'Saúde mental, comportamento e bem-estar',
    perfis: [
      ['Lívia Ramos', 'Psicoterapia individual com foco em bem-estar emocional e relações interpessoais.'],
      ['Thiago Moraes', 'Acompanhamento psicológico de adultos em períodos de mudança.']
    ]
  },
  {
    id: 'avaliacao-psicologica',
    nome: 'Avaliação Psicológica',
    descricao: 'Uso técnico de testes, entrevistas e avaliações.',
    perfis: [
      ['Renata Sá', 'Entrevistas e avaliação psicológica de adultos.'],
      ['Felipe Dantas', 'Avaliação psicológica com foco em comportamento e aspectos emocionais.']
    ]
  },
  {
    id: 'psicopedagogia',
    nome: 'Psicopedagogia',
    descricao: 'Processos de aprendizagem e identificação de distúrbios escolares.',
    perfis: [
      ['Isabela Torres', 'Acompanhamento de estudantes com dificuldades de aprendizagem.'],
      ['Danilo Castro', 'Orientação a famílias sobre estratégias e rotinas de estudo.']
    ]
  },
  {
    id: 'neuropsicologia',
    nome: 'Neuropsicologia',
    descricao: 'Relação entre o funcionamento do cérebro e comportamento.',
    perfis: [
      ['Dr. Marcos Mendes', 'Avaliação neuropsicológica de atenção, memória e funções executivas em adultos.', {
        foto: '0c005', nota: '4.8', avaliacoes: 198,
        turnos: [['09:00', '10:00', '10:30', '11:00', '13:30', '14:00'], turnosDemo[2]]
      }],
      ['Dra. Carla Mendes', 'Acompanhamento neuropsicológico com foco em memória, atenção e aprendizagem.', {
        foto: '0a320', nota: '4.8', avaliacoes: 198, experiencia: '10 anos de experiência',
        turnos: [['09:00', '10:00', '10:30', '11:00'], turnosDemo[3]]
      }]
    ]
  }
];

function profissionaisDemo(especialidade, hoje, catalogo = especialidades) {
  const indice = catalogo.indexOf(especialidade);
  return especialidade.perfis.map(([nome, bio, perfil = {}], posicao) => {
    const codigo = indice * 2 + posicao;
    const agenda = new Map();
    const turnos = perfil.turnos ?? turnosDemo;
    for (let prazo = 1; prazo <= 28; prazo++) {
      const data = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + prazo);
      if (data.getDay() === 0 || data.getDay() === 6 || (prazo + codigo) % 3 !== 0) continue;
      const turno = perfil.turnos ? agenda.size : Math.floor(prazo / 3) + codigo;
      agenda.set(chaveData(data), turnos[turno % turnos.length]);
    }
    return { nome, bio, agenda, area: especialidade.nome, foto: especialidade.id === 'cardiologia' ? ['0c005', '0a320'][posicao] : null, ...perfil };
  });
}

function chaveData(data) {
  return [data.getFullYear(), data.getMonth() + 1, data.getDate()].map(valor => String(valor).padStart(2, '0')).join('-');
}
