export const INTEREST_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSem3dJQ0LFkeQDDNxvahbhNSKn72tOnYc8Fynr1tKsuLlwHyA/viewform?usp=publish-editor';

export type OlfactoryFamily = 'Todos' | 'Âmbar' | 'Amadeirado' | 'Floral';

export interface Fragrance {
  id: string;
  name: string;
  family: Exclude<OlfactoryFamily, 'Todos'>;
  concentration: string;
  volume: string;
  price: string;
  editionNote: string;
  summary: string;
  story: string;
  image: string;
  imageAlt: string;
  fixationHours: string;
  sillage: string;
  occasion: string;
  pyramid: {
    top: string[];
    heart: string[];
    base: string[];
  };
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_perfume_atelier_1797028033164.jpg',
  alt: "Frasco de cristal facetado do perfume L'Ambre Nomade com tampa de bronze escovado sobre pedra travertino iluminada pelo sol da manhã.",
};

export const CRAFT_IMAGE = {
  src: '/src/assets/images/craft_atelier_botanicals_1797028034161.jpg',
  alt: 'Bancada artesanal de perfumaria com frascos âmbar de óleos essenciais de sândalo e bergamota, balança de latão e pipetas de vidro sob luz natural.',
};

export const FRAGRANCES: Fragrance[] = [
  {
    id: 'luna-charre',
    name: 'Luna Charré',
    family: 'Amadeirado',
    concentration: 'Extrait de Parfum 28%',
    volume: '100 ml',
    price: 'R$ 520',
    editionNote: 'Lote numerado · 180 frascos',
    summary:
      'Carvalho tostado, âmbar resinoso e incenso seco em equilíbrio noturno, com rastro quente e envolvente.',
    story:
      'Inspirado na madeira que guarda o calor das brasas após o anoitecer, Luna Charré abre com pimenta preta moída na hora e evolui para um acorde denso de carvalho defumado e resina de benjoim.',
    image: '/src/assets/images/perfume_ambre_noir_1797028032693.jpg',
    imageAlt:
      'Frasco âmbar esfumado de Luna Charré com tampa de carvalho escuro sobre pedestal de pedra travertino.',
    fixationHours: '14 horas na pele',
    sillage: 'Moderada a marcante',
    occasion: 'Noites frias e encontros formais',
    pyramid: {
      top: ['Pimenta Preta de Madagascar', 'Bergamota da Sicília', 'Cardamomo Verde'],
      heart: ['Carvalho Defumado', 'Íris Negra', 'Folha de Tabaco'],
      base: ['Âmbar Cinza Botânico', 'Benjoim do Sião', 'Sândalo Album'],
    },
  },
  {
    id: 'aura-iris',
    name: 'Aura Iris',
    family: 'Floral',
    concentration: 'Extrait de Parfum 26%',
    volume: '100 ml',
    price: 'R$ 490',
    editionNote: 'Lote numerado · 220 frascos',
    summary:
      'Íris branca pulverulenta, pera fresca e almíscar acetinado que se fundem à pele como linho recém-passado.',
    story:
      'Construído em torno do rizoma de íris envelhecido por três anos antes da extração, Aura Iris entrega um floral arquitetônico, luminoso e contido, sem doçura excessiva.',
    image: '/src/assets/images/perfume_iris_blanc_1797028032550.jpg',
    imageAlt:
      'Frasco de cristal lapidado de Aura Iris com líquido dourado claro e tampa de latão acetinado ao lado de uma flor de íris branca.',
    fixationHours: '11 horas na pele',
    sillage: 'Elegante e próxima',
    occasion: 'Uso diário, atelier e meia-estação',
    pyramid: {
      top: ['Pera Williams', 'Mandarina Branca', 'Semente de Ambreta'],
      heart: ['Manteiga de Íris Pálida', 'Flor de Laranjeira', 'Chá Branco'],
      base: ['Almíscar Acetinado', 'Cedro da Virgínia', 'Fava Tonka Suave'],
    },
  },
  {
    id: 'botanical-drift',
    name: 'Botanical Drift',
    family: 'Amadeirado',
    concentration: 'Eau de Parfum 22%',
    volume: '100 ml',
    price: 'R$ 490',
    editionNote: 'Disponível para reserva',
    summary:
      'Vetiver mineral, folha de oliveira esmagada e âmbar seco em uma composição limpa de frescor terroso.',
    story:
      'Botanical Drift captura o contraste entre a brisa costeira sobre folhagem seca e o calor da pedra calcária sob o sol do meio-dia.',
    image: '/src/assets/images/perfume_vetiver_terre_1797028033462.jpg',
    imageAlt:
      'Frasco verde-oliva translúcido de Botanical Drift com tampa de pedra esculpida sobre bloco calcário com sombra botânica.',
    fixationHours: '10 horas na pele',
    sillage: 'Aérea e persistente',
    occasion: 'Dias quentes e rotina ao ar livre',
    pyramid: {
      top: ['Folha de Oliveira', 'Limão Siciliano', 'Gálbano Verde'],
      heart: ['Vetiver do Haiti', 'Sálvia Esclareia', 'Cipreste'],
      base: ['Âmbar Seco', 'Musgo de Carvalho', 'Madeira de Guaiaco'],
    },
  },
  {
    id: 'ambre-nomade',
    name: "L'Ambre Nomade",
    family: 'Âmbar',
    concentration: 'Extrait de Parfum 30%',
    volume: '100 ml',
    price: 'R$ 560',
    editionNote: 'Assinatura da casa · Lote 04',
    summary:
      'Nossa criação principal: âmbar dourado, açafrão quente e baunilha em fava macerada sem açúcar refinado.',
    story:
      "L'Ambre Nomade nasceu da busca por um perfume ambarado que mantivesse transparência luminosa mesmo em concentração de 30%. Envolvente do primeiro borrifo ao dia seguinte.",
    image: '/src/assets/images/hero_perfume_atelier_1797028033164.jpg',
    imageAlt:
      "Frasco de L'Ambre Nomade em vidro cristalino facetado com líquido dourado intenso.",
    fixationHours: '16 horas na pele',
    sillage: 'Envolvente e duradoura',
    occasion: 'Assinatura pessoal e ocasiões especiais',
    pyramid: {
      top: ['Açafrão Vermelho', 'Laranja Amarga', 'Néroli'],
      heart: ['Ládano Espanhol', 'Rosa Damascena', 'Mirra'],
      base: ['Âmbar Dourado', 'Fava de Baunilha Bourbon', 'Patchouli Envelhecido'],
    },
  },
];

export const CRAFTSMANSHIP_PILLARS = [
  {
    index: '01.',
    title: 'Óleos essenciais de colheita única',
    description:
      'Selecionamos extratos botânicos de pequenos produtores da Sicília, Grasse e Madagascar, preservando a complexidade natural de cada safra sem diluentes sintéticos agressivos.',
  },
  {
    index: '02.',
    title: 'Maceração lenta de 90 dias',
    description:
      'Cada lote repousa por três meses em temperatura controlada antes do envase, permitindo que as notas cítricas, florais e resinosas se integrem com maciez na pele.',
  },
  {
    index: '03.',
    title: 'Concentração Extrait até 30%',
    description:
      'Enquanto fragrâncias comerciais operam entre 12% e 15%, nossas fórmulas entregam fixação superior a 12 horas com evolução gradual ao longo de todo o dia.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Camila Vasconcelos',
    role: 'Arquiteta · São Paulo',
    fragrance: "L'Ambre Nomade",
    quote:
      'Eu evitava perfumes ambarados porque costumavam ficar pesados e enjoativos após duas horas. Com o L’Ambre Nomade, a fragrância abre luminosa e permanece intacta no punho até o dia seguinte sem cansar o olfato.',
  },
  {
    name: 'Henrique Alencar',
    role: 'Diretor Criativo · Belo Horizonte',
    fragrance: 'Luna Charré',
    quote:
      'A madeira defumada do Luna Charré não parece artificial em momento algum. Recebo perguntas sobre qual perfume estou usando em quase toda reunião noturna, mesmo oito horas depois de aplicar.',
  },
  {
    name: 'Beatriz Mendonça',
    role: 'Curadora de Arte · Rio de Janeiro',
    fragrance: 'Aura Iris',
    quote:
      'Buscava um floral seco e minimalista que funcionasse bem no calor úmido. O Aura Iris tem a textura exata de linho limpo com um fundo amadeirado discreto que dura o expediente inteiro.',
  },
];
