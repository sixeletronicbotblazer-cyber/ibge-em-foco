// Prova social para o popup de vendas.
// Nomes fictícios de demonstração. Quando a loja tiver pedidos reais,
// popule window.IBGE_PURCHASES no index.html — pedidos reais têm prioridade.
export const socialProofConfig = {
  firstDelay: 6000,      // primeiro popup após 6s na página
  visibleFor: 7000,      // cada popup fica visível por 7s
  minInterval: 22000,    // intervalo mínimo entre popups
  maxInterval: 46000,    // intervalo máximo entre popups
  minMinutes: 2,         // "há X minutos" — mínimo
  maxMinutes: 38         // "há X minutos" — máximo
};

export const socialProofList = [
  { firstName: 'Mariana Duarte',     city: 'São Paulo',        state: 'SP' }, // capital
  { firstName: 'Carlos Eduardo M.',  city: 'Fortaleza',        state: 'CE' }, // capital
  { firstName: 'Juliana Ribeiro',    city: 'Curitiba',         state: 'PR' }, // capital
  { firstName: 'Marcos Vinícius L.', city: 'Rio de Janeiro',   state: 'RJ' }, // capital
  { firstName: 'Fernanda Costa',     city: 'Belo Horizonte',   state: 'MG' }, // capital
  { firstName: 'Rafael Almeida',     city: 'Salvador',         state: 'BA' }, // capital
  { firstName: 'Patrícia Nunes',     city: 'Teresina',         state: 'PI' }, // capital
  { firstName: 'Thiago Oliveira',    city: 'Porto Alegre',     state: 'RS' }, // capital
  { firstName: 'Camila Rocha',       city: 'Belém',            state: 'PA' }, // capital
  { firstName: 'Bruno Fernandes',    city: 'Recife',           state: 'PE' }, // capital
  { firstName: 'Larissa Mendes',     city: 'Goiânia',          state: 'GO' }, // capital
  { firstName: 'Diego Santos',       city: 'Vitória',          state: 'ES' }, // capital
  { firstName: 'Aline Pereira',      city: 'Florianópolis',    state: 'SC' }, // capital
  { firstName: 'Gabriel Lima',       city: 'Natal',            state: 'RN' }, // capital
  { firstName: 'Simone Barros',      city: 'Aracaju',          state: 'SE' }, // capital
  { firstName: 'Vanessa Cardoso',    city: 'Manaus',           state: 'AM' }, // capital
  { firstName: 'Roberto Assis',      city: 'Uberlândia',       state: 'MG' }, // interior
  { firstName: 'Letícia Gomes',      city: 'Caruaru',          state: 'PE' }, // interior
  { firstName: 'Jonathan Ferreira',  city: 'Maringá',          state: 'PR' }  // interior
];
