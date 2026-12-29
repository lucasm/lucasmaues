export interface Product {
  /** Public URL (/shop/slug): keep it when the title changes */
  slug: string
  title: string
  manufacturer?: string
  stars: number
  topSale?: boolean
  description: string
  /** Amazon */
  url?: string
  /** Mercado Livre */
  url_2?: string
  /** AliExpress */
  url_3?: string
  cupom?: string[]
  image: string
  category: string
}

export const productsBR: Product[] = [
  {
    slug: 'lift-vertical-mouse',
    title: 'Lift Vertical Mouse',
    manufacturer: 'Logitech',
    stars: 4.8,
    description:
      'Mouse ergonômico e Bluetooth, porém mais compacto que o MX Master. Recomendado para quem tem mãos menores.',
    url: 'https://amzn.to/3HKL5VS',
    url_2: 'https://mercadolivre.com/sec/25EAYdg',
    image:
      'https://m.media-amazon.com/images/I/61OkuiCWbDL.__AC_SX300_SY300_QL70_ML2_.jpg',
    category: 'Mouse',
  },
  {
    slug: 'apple-iphone-17-256gb',
    title: 'Apple iPhone 17 256GB',
    manufacturer: 'Apple',
    stars: 4.6,
    description:
      'Considerado por especialistas o melhor iPhone base de todos os tempos da Apple. O novo iPhone padrão para quem busca qualidade e inovação. Com chip A19, câmera absurda, tela OLED em 120Hz e rede 5G. Com desempenho reconhecido, boa duração de bateria e conexão USB-C.',
    url: 'https://amzn.to/4bR63SJ',
    url_2: 'https://meli.la/2LGmktA',
    image: 'https://m.media-amazon.com/images/I/41c7vpeEZNL._AC_SX679_.jpg',
    category: 'Smartphone',
  },
  {
    slug: 'amazon-echo-dot-max',
    title: 'Amazon Echo Dot Max',
    manufacturer: 'Amazon',
    stars: 4.7,
    description:
      '"Alexa, toca minha playlist Instrumental". Essa é uma perfeita caixa de som com IA de automação residencial. Toca música, informa o clima/tempo, alarmes, despertador e conversa com inteligência geral. É possível conectar outros dispositivos para controlar por voz (TV, lâmpadas, ar condicionado, etc) e assim podemos automatizar a casa inteira.',
    url: 'https://amzn.to/3N2i0uG',
    image: 'https://m.media-amazon.com/images/I/71HgfqBVvIL._AC_SY879_.jpg',
    category: 'Áudio',
  },
  {
    slug: 'stanley-aerolight-fast-flow-garrafa-termica',
    title: 'Stanley Aerolight Fast Flow Garrafa Térmica',
    manufacturer: 'Stanley',
    stars: 4.7,
    description:
      'Garrafa térmica com construção sólida e qualidade reconhecida Stanley. Capacidade de 710ML. Aço de ótima qualidade, inoxidável e livre de BPA. Ideal para o trabalho, academia, viagens e o dia a dia.',
    url: 'https://amzn.to/3uDXl7H',
    url_2: 'https://mercadolivre.com/sec/21x7Pq8',
    image: 'https://m.media-amazon.com/images/I/41xxMGeDEaL._AC_SX679_.jpg',
    category: 'Lyfestyle',
  },
  {
    slug: 'apple-airpods-pro-3',
    title: 'Apple AirPods Pro 3 ',
    manufacturer: 'Apple',
    stars: 4.7,
    description:
      'O fone de ouvido Bluetooth da Apple é definitivo, depois de usar você não quer mais outros. Reconhecido pelo cancelamento de ruído ativo (ANC) e áudio espacial. Conexão perfeita com dispositivos Apple. Recarrega no estojo, conexão USB-C ou sem fio com MagSafe. Bateria de boa duração. Eu uso todo dia, e amo a qualidade do som impecável. Adoro ouvir Lossless com Dolby Atmos, é uma experiência incrível.',
    url: 'https://amzn.to/4aVbIXH',
    url_2: 'https://mercadolivre.com/sec/18rpDqw',
    image: 'https://m.media-amazon.com/images/I/41FBUBvUY1L._AC_SX679_.jpg',
    category: 'Áudio',
  },
  {
    slug: 'apple-airtag',
    title: 'Apple AirTag',
    manufacturer: 'Apple',
    stars: 4.8,
    description:
      'Rastreador da Apple para encontrar chaves, mochila, carteira e outros itens no app Buscar. Compacto, com bateria de longa duração e integração perfeita com iPhone.',
    url: 'https://amzn.to/4d0pw3N',
    url_2: 'https://meli.la/1jbLSgW',
    image: 'https://m.media-amazon.com/images/I/61bMNCeAUAL._AC_SX679_.jpg',
    category: 'Acessórios',
  },
  {
    slug: 'logitech-mx-keys-mini-teclado',
    title: 'Logitech MX Keys Mini Teclado',
    manufacturer: 'Logitech',
    stars: 4.8,
    topSale: true,
    description:
      'Um teclado bonito, compacto, macio e confortável. Conexão Bluetooth em 3 dispositivos e USB-C. Teclas iluminadas, botões personalizáveis e bateria recarregável. Ponto alto para a sua portabilidade, a qualidade na construção, e o design premium da Logitech. O que mais gosto é a tecla de função para alternar entre os dispositivos conectados, e poder levar ele para qualquer lugar.',
    url: 'https://amzn.to/3OwLrDM',
    url_2: 'https://mercadolivre.com/sec/169RhGw',
    image: 'https://m.media-amazon.com/images/I/71JFKFPi1VL._AC_SX679_.jpg',
    category: 'Teclado',
  },
  {
    slug: 'ipad-pro-m5-11-256gb',
    title: 'iPad Pro M5 11" 256GB',
    manufacturer: 'Apple',
    stars: 4.7,
    description:
      'O iPad Pro é o tablet mais poderoso do mercado. Com chip M5, tela Liquid Retina de 11 polegadas, 120Hz, conexão USB-C e rede 5G. Ideal para produtividade, criatividade e entretenimento. Com desempenho reconhecido, boa duração de bateria e qualidade de construção premium.',
    url: 'https://amzn.to/4coPXQp',
    url_2: 'https://meli.la/2cgQojK',
    image: 'https://m.media-amazon.com/images/I/51A9ozaiskL._AC_SX679_.jpg',
    category: 'Tablet',
  },
  {
    slug: 'entendendo-algoritmos',
    title: 'Entendendo Algoritmos',
    manufacturer: 'Novatec',
    stars: 4.8,
    description:
      'O livro mais querido da comunidade de tecnologia! Justificável, pois neste livro qualquer pessoa pode aprender como funcionam os algoritmos e as estruturas de dados elementares da Computação moderna. Essencial para qualquer programador, seja iniciante ou experiente. Com esse livro, tudo fica bem fácil de entender. Com exemplos em Python. Recomendo tanto para quem está começando na programação ou para quem quer revisar conceitos clássicos.',
    url: 'https://amzn.to/400hrUR',
    image: 'https://m.media-amazon.com/images/I/71Vkg7GfPFL._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'o-programador-pragmatico',
    title: 'O Programador Pragmático',
    manufacturer: 'Alta Books',
    stars: 4.7,
    description:
      'Esse é um livro para todo programador. São dicas e as principais armadilhas em desenvolvimento de software. O que mais gosto é como o autor aborda a importância da comunicação e do trabalho em equipe. Com exemplos práticos e fáceis de entender.',
    url: 'https://amzn.to/3MbyOw9',
    image: 'https://m.media-amazon.com/images/I/61hewOW+8zL._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'logitech-brio-500-webcam',
    title: 'Logitech Brio 500 Webcam',
    manufacturer: 'Logitech',
    stars: 4.8,
    description:
      'A webcam perfeita para o home office. Qualidade de vídeo Full HD, foco automático, microfones duplos que reduzem ruídos ambientes e protetor de privacidade. Possuí vários ajustes de melhoria, foco e estabilização de imagem via software. Com cabo USB-C.',
    url: 'https://amzn.to/4cnZe9t',
    url_2: 'https://mercadolivre.com/sec/1MTXh2w',
    image: 'https://m.media-amazon.com/images/I/51F3uryF62L._AC_SX679_.jpg',
    category: 'Vídeo',
  },
  {
    slug: 'apple-pencil-pro',
    title: 'Apple Pencil Pro',
    manufacturer: 'Apple',
    stars: 4.7,
    description:
      'O Apple Pencil Pro é a ferramenta perfeita para quem deseja desenhar, escrever e interagir com iPads mais novos, de forma precisa e natural. Com sensibilidade à pressão e inclinação, oferece uma experiência de escrita e desenho incrível. Recarregável por indução magnética no iPad.',
    url: 'https://amzn.to/4vf6ZYQ',
    url_2: 'https://meli.la/19o8cr3',
    image: 'https://m.media-amazon.com/images/I/41A7QLGVA6L._AC_SX679_.jpg',
    category: 'Tablet',
  },
  {
    slug: 'mochila-dell-pro-ecoloop',
    title: 'Mochila Dell Pro EcoLoop ',
    manufacturer: 'Dell',
    stars: 4.8,
    description:
      'Apenas a melhor mochila para notebooks. Super confortável, com divisões bem elaboradas (cabe 2 notebooks + caderno e objetos), feita com material reciclado do oceano (OceanCycle Certified), com resistência à água e bolsos para garrafas. Ideal para o trabalho e faculdade. Obrigado Dell.',
    url: 'https://amzn.to/3TgB6yc',
    url_2: 'https://mercadolivre.com/sec/2CjyvZm',
    image: 'https://m.media-amazon.com/images/I/618gzjkcMyL._AC_SX679_.jpg',
    category: 'Acessórios',
  },
  {
    slug: 'jbl-charge-6-caixa-de-som-bluetooth',
    title: 'JBL Charge 6 caixa de som Bluetooth',
    manufacturer: 'JBL',
    stars: 4.8,
    topSale: true,
    description:
      'A minha caixa de som Bluetooth portátil da JBL. O que mais gosto é que funciona como Power Bank. Outro destaque é o suporte a reprodução de áudio Lossless (sem perdas) via USB-C. A resistência à água e bateria de longa duração também estão aqui. Graves, médios e agudos equilibrados! Para toda hora!',
    url: 'https://amzn.to/3JAQz9X',
    url_2: 'https://mercadolivre.com/sec/2Divb6c',
    image: 'https://m.media-amazon.com/images/I/61DdMwVE8QL._AC_SX679_.jpg',
    category: 'Áudio',
  },
  {
    slug: 'iphone-16-pro-256gb-titanio',
    title: 'iPhone 16 Pro 256GB Titânio',
    manufacturer: 'Apple',
    stars: 4.7,
    description:
      'O meu celular. Câmera tripla com sensor LiDAR, tela Super Retina XDR com ProMotion (120Hz), chip A17 Pro, 8GB de RAM e 256GB de armazenamento. iOS atualizado, conexão USB-C, rede 5G e bateria de longa duração. Um dos melhores smartphones do mercado. Com desempenho reconhecido.',
    url: 'https://amzn.to/3JIqB4f',
    url_2: 'https://mercadolivre.com/sec/1ZecHiM',
    image: 'https://m.media-amazon.com/images/I/61irT-Uu+8L._AC_SX679_.jpg',
    category: 'Smartphone',
  },
  {
    slug: 'macbook-air-m4-13-16gb-256gb',
    title: 'MacBook Air M4 13" 16GB 256GB',
    manufacturer: 'Apple',
    stars: 4.8,
    description:
      'O notebook portátil da Apple definitivo. Ótimo desempenho. Com chip M4 e duração de bateria incrível. Tela Retina, ou seja, qualidade de imagem excelente, em resolução 2560x1600. Ponto alto para a portabilidade, design e a qualidade da construção. Uma obra prima!',
    url: 'https://amzn.to/3NMu3NL',
    image: 'https://m.media-amazon.com/images/I/51xUXDpOifL._AC_SX679_.jpg',
    category: 'Computador',
  },
  {
    slug: 'hyperx-solocast-microfone-usb-c',
    title: 'HyperX Solocast microfone USB-C',
    manufacturer: 'HyperX',
    stars: 4.8,
    description:
      'O melhor microfone para home office. Ótimo custo-benefício. Com qualidade de estúdio e USB-C. Ideal para chamadas de vídeo, streamers e podcasters. Possuí luz indicativa para o microfone e botão de liga/desliga individual.',
    url: 'https://amzn.to/4dkvaMl',
    url_2: 'https://mercadolivre.com/sec/32y1APi',
    image: 'https://m.media-amazon.com/images/I/61Aw6bzkFQL._AC_SX679_.jpg',
    category: 'Áudio',
  },
  {
    slug: 'jbl-go-4-caixa-de-som-bluetooth',
    title: 'JBL Go 4 caixa de som Bluetooth',
    manufacturer: 'JBL',
    stars: 4.8,
    description:
      'Caixinha de som Bluetooth super portátil. Qualidade JBL. Um ótimo presente para quem você gosta. O mais legal: classificação IP67, resistência à água e poeira. Graves, médios e agudos equilibrados! Para toda hora!',
    url: 'https://amzn.to/3NMnRW2',
    url_2: 'https://meli.la/25NgrfQ',
    image:
      'https://m.media-amazon.com/images/I/71HdLDJEEUL._AC_SY300_SX300_QL70_ML2_.jpg',
    category: 'Áudio',
  },
  {
    slug: 'mx-master-4-mouse',
    title: 'MX Master 4 Mouse',
    manufacturer: 'Logitech',
    stars: 4.4,
    description:
      'Considerado o melhor mouse do mercado, o MX Master é o mouse mais confortável e prático para trabalhar. Ele tem um design ergonômico que se encaixa perfeitamente na mão, proporcionando conforto durante longas horas de uso. Com botões personalizáveis, rolagem super rápida e conexão Bluetooth, é ideal para quem busca produtividade e eficiência. O MX Master 4 é a evolução desse clássico, com melhorias na ergonomia e desempenho.',
    url: 'https://amzn.to/41QSgFK',
    url_2: 'https://meli.la/2ApYBHx',
    image: 'https://m.media-amazon.com/images/I/61z3ENJubZL._AC_SX679_.jpg',
    category: 'Mouse',
  },
  {
    slug: 'logitech-mx-vertical-mouse',
    title: 'Logitech MX Vertical Mouse',
    manufacturer: 'Logitech',
    stars: 4.7,
    description:
      'O melhor mouse ergonômico criado pela indústria. A pegada é superior ao MX Master (minha mão é grande). Você vai dizer "adeus dores no pulso" e me agradecer. Conexão Bluetooth, USB-C, botões personalizáveis e bateria recarregável. A Logitech pesquisou a ergonomia da mão humana para encontrar o design perfeito, e desenvolveu um mouse super prático e confortável. Funciona em qualquer superfície, e até 3 dispositivos conectados. Compatível com macOS, Windows, Linux, iPadOS e Android.',
    url: 'https://amzn.to/3Q2pxHV',
    url_2: 'https://mercadolivre.com/sec/1ffSj1x',
    image: 'https://m.media-amazon.com/images/I/71P5QJEcfRL._AC_SX679_.jpg',
    category: 'Mouse',
  },

  {
    slug: 'mini-projetor-portatil-4k-full-hd-5g-wifi-6-bt-5-0-8000-lumens',
    title: 'Mini Projetor Portatil 4K Full HD 5G WiFi 6 BT 5.0 8000 Lumens',
    manufacturer: 'Magcubic',
    stars: 4.4,
    description:
      'O melhor custo-benefício em projetor portátil do mercado. Com sistema Android, resolução Full HD (1080p) e 4K (2160p), HDMI, USB, Bluetooth 5.0 e Wi-Fi 6, auto falantes integrados e suporte a 8000 lumens de brilho. Uma maravilha chinesa da Magcubic, que é uma marca de projetores portáteis com ótimas avaliações. Ideal para assistir filmes, séries e jogar.',
    url: 'https://amzn.to/4aLdasx',
    url_3: 'https://s.click.aliexpress.com/e/_DmqI0oB',
    image:
      'https://m.media-amazon.com/images/I/61KC3SIdquL._AC_SX300_SY300_QL70_ML2_.jpg',
    category: 'Vídeo',
  },
  {
    slug: 'headphone-sony-wh-1000xm5-com-anc',
    title: 'Headphone Sony WH-1000XM5 com ANC',
    manufacturer: 'Sony',
    stars: 4.6,
    description:
      'O fone de ouvido Bluetooth com cancelamento de ruído ativo (ANC) premium do mercado, bateria de 30h e qualidade de som incrível da Sony. Ótimo para basicamente tudo. O custo-benefício é imbatível, e a qualidade de som é surpreendente para um fone nessa faixa de preço. Suporta Alexa. Com cabo USB-C incluso. O otimizador automático de cancelamento de ruído (NC) ajusta o nível de cancelamento de ruído com base no ambiente, para uma experiência personalizada.',
    url: 'https://amzn.to/48h8ICX',
    url_2: 'https://meli.la/11keX2w',
    image: 'https://m.media-amazon.com/images/I/61vJtKbAssL._AC_SX679_.jpg',
    category: 'Áudio',
  },
  {
    slug: 'soundcore-life-q30-fone-de-ouvido-com-anc',
    title: 'Soundcore Life Q30 fone de ouvido com ANC',
    manufacturer: 'Anker',
    stars: 4.7,
    topSale: true,
    description:
      'Fone de ouvido Bluetooth com cancelamento de ruído ativo (ANC), drivers Hi-Res, bateria de 40h e qualidade de som incrível. Ótimo para basicamente tudo. Virou o novo queridinho da galera, e é fácil entender o motivo. O custo-benefício é imbatível, e a qualidade de som é surpreendente para um fone nessa faixa de preço.',
    url: 'https://amzn.to/4bR8chf',
    url_2: 'https://meli.la/31LAwgK',
    image: 'https://m.media-amazon.com/images/I/61djooiCKWL._AC_SX679_.jpg',
    category: 'Áudio',
  },
  {
    slug: 'soundcore-space-q45-fone-de-ouvido-com-anc',
    title: 'Soundcore Space Q45 fone de ouvido com ANC',
    manufacturer: 'Anker',
    stars: 4.5,
    description:
      'Fone de ouvido Bluetooth com cancelamento de ruído adaptativo (Adaptive ANC), drivers LDAC e selo Hi-Res para áudio sem fio de máxima resolução, bateria 40h e qualidade de som incrível. Ótimo para basicamente tudo, seja para ouvir música, assistir filmes ou jogar.',
    url: 'https://amzn.to/48bU9Ay',
    url_3: 'https://s.click.aliexpress.com/e/_DEGlTSJ',
    image: 'https://m.media-amazon.com/images/I/71x0XWLSxcL._AC_SX679_.jpg',
    category: 'Áudio',
  },
  {
    slug: 'filtro-de-linha-5-tomadas',
    title: 'Filtro de linha 5 tomadas',
    manufacturer: 'Clamper',
    stars: 4.9,
    topSale: true,
    description:
      'Proteja seus equipamentos! Raios e surtos de tensão podem sobrecarregar a rede elétrica. Filtro de linha da Clamper, com 5 tomadas e cabo de 1,5m.',
    url: 'https://amzn.to/3Mb5Mg9',
    url_2: 'https://mercadolivre.com/sec/1kzXLvN',
    image: 'https://m.media-amazon.com/images/I/51C9M7zl-5L._AC_SX679_.jpg',
    category: 'Acessórios',
  },
  {
    slug: 'xiaomi-redmi-note-12-128gb',
    title: 'Xiaomi Redmi Note 12 128GB',
    manufacturer: 'Xiaomi',
    stars: 4.7,
    description:
      'Smarthphone Android com preço imbatível e dois chips SIM. Precisa de um celular secundário ou dar presente? Esse é ótimo.',
    url: 'https://amzn.to/4bp2Tn6',
    url_2: 'https://mercadolivre.com/sec/2Vj2EQr',
    image: 'https://m.media-amazon.com/images/I/61FQ61igtVL._AC_SY879_.jpg',
    category: 'Smartphone',
  },
  {
    slug: 'fone-de-ouvido-bluetooth-tws-philips',
    title: 'Fone de Ouvido Bluetooth TWS Philips',
    manufacturer: 'Philips',
    stars: 4.3,
    description:
      'Fone de ouvido Bluetooth TWS super barato. Ótimo custo-benefício. 18 horas. Ideal para quem busca qualidade e preço baixo.',
    url: 'https://amzn.to/3UjBFWY',
    image: 'https://m.media-amazon.com/images/I/61uMQCVH0CL._AC_SX679_.jpg',
    category: 'Áudio',
  },
  {
    slug: 'jbl-flip-7-caixa-de-som-bluetooth',
    title: 'JBL Flip 7 caixa de som Bluetooth',
    manufacturer: 'JBL',
    stars: 4.8,
    description:
      'Caixa de som Bluetooth portátil com qualidade JBL. Com classificação IP67, resistência à água e poeira. Graves, médios e agudos equilibrados! Para toda hora! Auracast para compartilhar música com outros dispositivos compatíveis. Bateria de longa duração.',
    url: 'https://amzn.to/4sYSk2w',
    url_2: 'https://meli.la/2NHYSPq',
    image: 'https://m.media-amazon.com/images/I/61S6CABfB7L._AC_SX679_.jpg',
    category: 'Áudio',
  },
  {
    slug: 'jbl-tune-110',
    title: 'JBL Tune 110',
    manufacturer: 'JBL',
    stars: 4.6,
    description:
      'Fone de ouvido com fio e microfone, super durável. Aquele que você acha no fundo da gaveta e te salva na hora do aperto.',
    url: 'https://amzn.to/46Dtp9h',
    url_2: 'https://mercadolivre.com/sec/2nS6ikH',
    image: 'https://m.media-amazon.com/images/I/51bYMYoBKDL._AC_SX679_.jpg',
    category: 'Áudio',
  },
  {
    slug: 'mx-keys-s-teclado',
    title: 'MX Keys S Teclado',
    manufacturer: 'Logitech',
    stars: 4.7,
    description:
      'Teclado Bluetooth completo. Conecta e alterna em 3 dispositivos. Com teclas numéricas dedicadas. Famoso pela alta produtividade e durabilidade. A Logitech fez aqui uma obra prima, principalmente para quem exige do teclado.',
    url: 'https://amzn.to/3tLZkpo',
    url_2: 'https://mercadolivre.com/sec/198G2oX',
    image: 'https://m.media-amazon.com/images/I/71Tjmco5WRL._AC_SX679_.jpg',
    category: 'Teclado',
  },
  {
    slug: 'adaptador-conversor-usb-c-para-usb-3-0',
    title: 'Adaptador conversor USB-C para USB 3.0',
    manufacturer: 'Ugreen',
    stars: 4.7,
    description:
      'O adaptador USB-C para USB 3.0 da Ugreen é um acessório essencial para quem precisa conectar dispositivos USB tradicionais a portas USB-C modernas. Suporta transferência de dados rápida e carregamento eficiente.',
    url: 'https://amzn.to/4cqbXKE',
    image: 'https://m.media-amazon.com/images/I/51a6-2BG3QL._AC_SX679_.jpg',
    category: 'Acessórios',
  },
  {
    slug: 'luminaria-inteligente-quadrada-18w-led-wi-fi',
    title: 'Luminária Inteligente Quadrada 18W LED Wi-Fi',
    manufacturer: 'Elgin',
    stars: 4.6,
    description:
      'É a minha luminária principal do quarto, LED inteligente com controle de temperatura de cor branca ou amarela (3000-6500K) e brilho ajustável. Conexão Wi-Fi para controle remoto via aplicativo. Compatível com Alexa e Google. Ideal para criar a iluminação perfeita.',
    url: 'https://amzn.to/4slY3y3',
    image: 'https://m.media-amazon.com/images/I/51zUiesJMjL._AC_SX679_.jpg',
    category: 'Iluminação',
  },
  {
    slug: 'lampada-inteligente-15w-led-rgb-wi-fi',
    title: 'Lâmpada Inteligente 15W LED RGB Wi-Fi',
    manufacturer: 'Elgin',
    stars: 4.7,
    description:
      'É a minha lampada RGB do quarto, com controle de cores e brilho. Conexão Wi-Fi para controle remoto via aplicativo, Alexa ou Google. Ideal para colocar no abajur, no teto ou em qualquer outro lugar.',
    url: 'https://amzn.to/4du8bRD',
    image: 'https://m.media-amazon.com/images/I/61i1yPAlVLL._AC_SX679_.jpg',
    category: 'Iluminação',
  },
  {
    slug: 'abajur-luminaria-pixar',
    title: 'Abajur Luminária Pixar',
    manufacturer: 'Genérica',
    stars: 4.8,
    description:
      'Abajur com braço articulado, base para mesa e agarrador. Estilo Pixar. Bonito, simples e eficiente. Você pode combinar com uma lâmpada inteligente.',
    url: 'https://amzn.to/4crKlD3',
    url_2: 'https://mercadolivre.com/sec/1DoNpyN',
    image: 'https://m.media-amazon.com/images/I/510SeRtQxzL._AC_SX679_.jpg',
    category: 'Iluminação',
  },
  {
    slug: 'banquinho-apoio-de-pes',
    title: 'Banquinho Apoio de Pés',
    manufacturer: 'Genérica',
    stars: 4.6,
    description:
      'Apoio para os pés ergonômico. Altura ajustável em 6 posições. Sua saúde agradece.',
    url: 'https://amzn.to/3vmkkV7',
    image: 'https://m.media-amazon.com/images/I/615lH-lmwNL._AC_SX679_.jpg',
    category: 'Acessórios',
  },
  {
    slug: 'tv-55-oled-4k-s85f-samsung-vision-ai',
    title: 'TV 55" OLED 4K S85F Samsung Vision AI',
    manufacturer: 'Samsung',
    stars: 4.6,
    topSale: true,
    description:
      'TV OLED 4K com inteligência artificial. Imagem nítida, cores vibrantes e som imersivo. Ideal para quem busca qualidade de cinema em casa. Com sistema operacional Tizen, acesso a apps de streaming e controle por voz. A melhor TV para assistir filmes, séries e jogar.',
    image: 'https://m.media-amazon.com/images/I/61Sa-MU+WmL._AC_SX679_.jpg',
    category: 'Vídeo',
  },
  {
    slug: 'ar-condicionado-split-inverter-samsung-windfree-connect-12000-btus',
    title:
      'Ar-condicionado Split Inverter Samsung WindFree Connect 12.000 BTUs',
    manufacturer: 'Samsung',
    stars: 4.6,
    description:
      'Ar-condicionado super eficiente econômico. Com tecnologia WindFree (sem vento, que na verdade é vento leve sem barulhos). Conexão com Alexa e Wi-Fi. Calcula o gasto energético. Um dos mais eficientes em energia segundo Inmetro. Ideal para qualquer ambiente.',
    url: 'https://amzn.to/4tmG0Zu',
    url_2: 'https://meli.la/1zaPnnV',
    image: 'https://m.media-amazon.com/images/I/51ooWbDUxHL._AC_SX679_.jpg',
    category: 'Eletrodoméstico',
  },
  {
    slug: 'monitores-dell-4k-e-full-hd',
    title: 'Monitores Dell 4K e Full HD',
    manufacturer: 'Dell',
    stars: 4.8,
    description:
      'A Dell é referência em monitores de qualidade. Com resolução 4K / UHD e Full HD. Ideais para trabalhar e jogar. Com garantia e suporte pós-venda elogiado. Eu só compro monitores Dell.',
    url: 'https://amzn.to/4a7Osln',
    image:
      'https://m.media-amazon.com/images/I/81qinbve0BL.__AC_SX300_SY300_QL70_ML2_.jpg',
    category: 'Vídeo',
  },
  {
    slug: 'macbook-air-m1-13-8gb-256gb',
    title: 'MacBook Air M1 13" 8GB 256GB',
    manufacturer: 'Apple',
    stars: 4.8,
    description:
      'Notebook da Apple com o preço acessível. Atinge duração de bateria incrível com chip M1 da arquitetura Apple Silicon. Obra prima que, mesmo com 8GB de RAM, ainda compensa para tarefas simples do dia a dia, devido a  super otimização do macOS como sistema operacional.',
    url: 'https://amzn.to/4sgNPPD',
    url_2: 'https://meli.la/2W9wCpL',
    cupom: ['#LOJADEV500MACM1'],
    image: 'https://m.media-amazon.com/images/I/41-RhQeujUL._AC_SX679_.jpg',
    category: 'Computador',
  },
  {
    slug: 'suporte-para-notebooks',
    title: 'Suporte para Notebooks',
    manufacturer: 'Genérica',
    stars: 4.6,
    description: 'Segura essa marimba!',
    url: 'https://amzn.to/401PVGi',
    url_2: 'https://mercadolivre.com/sec/2UcDLBB',
    image: 'https://m.media-amazon.com/images/I/61ZqTo-kwpL._AC_SX679_.jpg',
    category: 'Computador',
  },
  {
    slug: 'hub-usb-c-adaptador-baseus',
    title: 'Hub USB-C Adaptador Baseus',
    manufacturer: 'Baseus',
    stars: 4.5,
    description:
      'Hub USB-C ideal para quem  precisa de mais entradas. Compatível com MacBooks e notebooks. Entradas: HDMI 4K, 1 USB-C, 3 USB-A e cartão TF/SD.',
    url: 'https://amzn.to/3JOcRS8',
    url_3: 'https://s.click.aliexpress.com/e/_DkmLDDz',
    image: 'https://m.media-amazon.com/images/I/71L42CoODhL._AC_SX679_.jpg',
    category: 'Acessórios',
  },
  {
    slug: 'xiaomi-smart-band-9-active-global',
    title: 'Xiaomi Smart Band 9 Active Global',
    manufacturer: 'Xiaomi',
    stars: 4.5,
    description:
      'Smartwatch leve, com ótimo custo benefício e qualidade Xiaomi. Tela AMOLED, monitoramento de sono, frequência cardíaca, oxigenação do sangue e mais de 100 modos esportivos. Recomendado para quem quer um smartwatch que faz o básico bem feito, com funcionalidades essenciais para saúde e esportes.',
    url: 'https://amzn.to/4sijJLF',
    url_2: 'https://meli.la/1EQYCf6',
    url_3: 'https://s.click.aliexpress.com/e/_DmOvjUx',
    image: 'https://m.media-amazon.com/images/I/51WOvToYRFL._AC_SX679_.jpg',
    category: 'Relógio',
  },
  {
    slug: 'apple-watch-se-3-gps-40mm',
    title: 'Apple Watch SE 3 GPS 40mm',
    manufacturer: 'Apple',
    stars: 4.8,
    description:
      'Smartwatch da Apple acessível, com GPS, monitoramento de sono, apps, esportes e saúde. Recomendado para quem quer um Apple Watch com preço mais baixo, mas ainda assim com boa performance e qualidade de construção. Ideal para quem tem iPhone e quer um smartwatch para acompanhar suas atividades diárias, monitorar a saúde e receber notificações.',
    url: 'https://amzn.to/48c75GC',
    url_2: 'https://meli.la/2mb4kKM',
    image: 'https://m.media-amazon.com/images/I/51+4V98kzgL._AC_SX679_.jpg',
    category: 'Relógio',
  },
  {
    slug: 'tablet-galaxy-tab-s10-lite-128gb-10-9-s-pen',
    title: 'Tablet Galaxy Tab S10 Lite 128GB 10.9" + S Pen',
    manufacturer: 'Samsung',
    stars: 4.8,
    description:
      'Uma ótima experiência de tablet Android com custo-benefício imbatível e qualidade Samsung. Tela de 10.9 polegadas, processador octa-core, 128GB de armazenamento e S Pen incluída. Ideal para produtividade, entretenimento e criatividade.',
    url: 'https://amzn.to/4scg8hO',
    image:
      'https://images.samsung.com/is/image/samsung/p6pim/br/feature/166409641/br-feature-gray-548477742?$900_N_JPG',
    category: 'Tablet',
  },
  {
    slug: 'apple-ipad-air-5-m1-10-9',
    title: 'Apple iPad Air 5 M1 10.9"',
    manufacturer: 'Apple',
    stars: 4.4,
    description:
      'O melhor e mais vendido tablet do mundo. Com chip M1, tela Liquid Retina e Touch ID.',
    url: 'https://amzn.to/4b1K5JX',
    image: 'https://m.media-amazon.com/images/I/41hgARuEKcL._AC_SX679_.jpg',
    category: 'Tablet',
  },
  {
    slug: 'moldura-quadro-a3-30x42',
    title: 'Moldura Quadro A3 30x42',
    manufacturer: 'Genérica',
    stars: 4.7,
    description:
      'Moldura perfeita para quadros, poster, diploma ou fotos. Vem com proteção de acetato.',
    url_2: 'https://mercadolivre.com/sec/1cb1vuB',
    image:
      'https://http2.mlstatic.com/D_NQ_NP_2X_750194-MLB49921050870_052022-F.webp',
    category: 'Acessórios',
  },
  {
    slug: 'organizador-de-livros-escritorio-acrimet',
    title: 'Organizador de Livros Escritório Acrimet',
    manufacturer: 'Acrimet',
    stars: 4.9,
    description: 'Essencial para sua estante de livros.',
    url: 'https://amzn.to/3UHEHWC',
    url_2: 'https://mercadolivre.com/sec/33SQY4e',
    image: 'https://m.media-amazon.com/images/I/51ygahMebML._AC_SX679_.jpg',
    category: 'Acessórios',
  },
  {
    slug: 'kindle-16-gb',
    title: 'Kindle 16 GB',
    manufacturer: 'Amazon',
    stars: 4.8,
    topSale: true,
    description:
      'O leitor de livros digitais definitivo. Na sua edição mais popular. Simples, compacto e leve, como deve ser. Ótimo para leituras ao sol ou antes de dormir. Com tela de alta resolução, iluminação ajustável e bateria de longa duração. Biblioteca com milhões de títulos, incluindo livros gratuitos e exclusivos. Ideal para quem ama ler ou quer começar.',
    url: 'https://amzn.to/4sR6Fhh',
    image: 'https://m.media-amazon.com/images/I/718jJRdvDsL._AC_SX679_.jpg',
    category: 'Tablet',
  },
  {
    slug: 'oneblade-aparador-e-barbeador-eletrico',
    title: 'OneBlade Aparador e Barbeador Elétrico',
    manufacturer: 'Philips',
    stars: 4.7,
    description:
      'Melhor aparador. Apara, raspa e contorna. Com 4 pentes. À prova d’água. Bivolt. Recarregável. Ideal para barba e pelos.',
    url: 'https://amzn.to/4cpLpJy',
    image: 'https://m.media-amazon.com/images/I/71jw9lwPCIL._AC_SX679_.jpg',
    category: 'Lyfestyle',
  },
  {
    slug: 'estruturas-de-dados-e-algoritmos-com-javascript',
    title: 'Estruturas de Dados e Algoritmos com JavaScript',
    manufacturer: 'Novatec',
    stars: 4.9,
    description:
      'Escrito pela programadora brasileira @Loaine. Aprenda estrutura de dados e algoritmos com exemplos em JavaScript.',
    url: 'https://amzn.to/3Fni1T2',
    image: 'https://m.media-amazon.com/images/I/71KGa1y8eaL._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'javascript-o-guia-definitivo',
    title: 'JavaScript: O Guia Definitivo',
    manufacturer: 'Alta Books',
    stars: 4.8,
    description:
      "Livro de referência JavaScript. Organizado pela consagrada O'Reilly. Recomendado para quem quer se aprofundar na linguagem.",
    url: 'https://amzn.to/3PWgEj6',
    image: 'https://m.media-amazon.com/images/I/91z1xY4ppaL._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'como-ser-um-programador-melhor',
    title: 'Como ser um Programador Melhor',
    manufacturer: 'Novatec',
    stars: 4.8,
    description:
      'Como se aperfeiçoar na programação? Independente do seu nível, ouça a experiência de Pete: técnicas e abordagens úteis para melhorar na programação e impulsionar a carreira.',
    url: 'https://amzn.to/3QxUBAu',
    image: 'https://m.media-amazon.com/images/I/71RWTuYLQiL._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'the-design-of-everyday-things',
    title: 'The Design of Everyday Things',
    manufacturer: 'Basic Books',
    stars: 4.8,
    description:
      'Livro número 1 de UX. O pai do Design centrado no Usuário e percursor da Experiência do Usuário, Donald A. Norman, escreveu este livro clássico, ensinando a todos a importância de criar design bom e como design ruim causa problemas graves.',
    url: 'https://amzn.to/4dFU8qC',
    image:
      'https://m.media-amazon.com/images/I/41Gih+kWb0L._SY445_SX342_ML2_.jpg',
    category: 'Livros',
  },
  {
    slug: 'cracking-the-coding-interview',
    title:
      'Cracking the Coding Interview: 189 programming questions & solutions',
    stars: 4.7,
    description:
      'Vai trabalhar na gringa meu fi, arrebenta na entrevista, crackeia tuuuudo!!!',
    url: 'https://amzn.to/46EDYZL',
    image: 'https://m.media-amazon.com/images/I/61mIq2iJUXL._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'thinking-in-systems',
    title: 'Thinking in Systems: A Primer',
    manufacturer: 'Chelsea Green',
    stars: 4.6,
    description: 'Bestseller sobre como os sistemas funcionam.',
    url: 'https://amzn.to/3M4mSwk',
    image: 'https://m.media-amazon.com/images/I/51ybHl0bT6L._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'codigo-limpo',
    title: 'Código Limpo: Habilidades Práticas do Agile Software',
    manufacturer: 'Alta Books',
    stars: 4.9,
    description:
      'Clássico sobre Clean Code de Uncle Bob. E polêmico: "Mesmo um código ruim pode funcionar, mas se ele não for bem pensado, pode acabar com uma empresa". Reconhecido por ajudar a escrever código de maior qualidade e eficiência. Recomendado para todo programador.',
    url: 'https://amzn.to/3QoWnEh',
    image: 'https://m.media-amazon.com/images/I/71dH97FwGbL._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'arquitetura-limpa',
    title:
      'Arquitetura Limpa: o Guia do Artesão Para Estrutura e Design de Software',
    stars: 4.9,
    description:
      'Clássico de Clean Architecture. Com exemplos em Java. Ensina a criar arquiteturas de software que sejam robustas e sustentáveis, adequadas para cada tipo de problema.',
    url: 'https://amzn.to/493NuXW',
    image: 'https://m.media-amazon.com/images/I/815d9tE7jSL._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'o-mitico-homem-mes',
    title: 'O mítico homem-mês: ensaios sobre engenharia de software',
    manufacturer: 'Alta Books',
    stars: 4.8,
    description: 'Clássico sobre engenharia de software.',
    url: 'https://amzn.to/4dpf2t1',
    image: 'https://m.media-amazon.com/images/I/71HNGP3tJbL._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'domain-driven-design',
    title:
      'Domain-Driven Design: Atacando as Complexidades no Coração do Software',
    manufacturer: 'Alta Books',
    stars: 4.8,
    description:
      'Clássico sobre DDD. Segundo as reviews, "um livro que muda a forma de pensar sobre software".',
    url: 'https://amzn.to/3Qs3jk9',
    image: 'https://m.media-amazon.com/images/I/61aIS4n2jZL._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'refatoracao',
    title: 'Refatoração: Aperfeiçoando o Design de Códigos',
    manufacturer: 'Novatec',
    stars: 4.9,
    description: 'Clássico sobre refatoração.',
    url: 'https://amzn.to/44rBPjV',
    image: 'https://m.media-amazon.com/images/I/81sTm5M7wjL._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'design-thinking',
    title:
      'Design Thinking: Uma metodologia poderosa para decretar o fim das velhas ideias',
    stars: 4.7,
    description: 'Clássico sobre design thinking.',
    url: 'https://amzn.to/3FpeN1l',
    image: 'https://m.media-amazon.com/images/I/61frFqn8n2L._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'super-thinking',
    title: 'Super Thinking: The big book of mental models',
    manufacturer: 'The Experiment',
    stars: 4.5,
    description:
      'Clássico sobre modelos mentais. Aprenda a pensar de forma eficaz.',
    url: 'https://amzn.to/403ZPau',
    image: 'https://m.media-amazon.com/images/I/815yQmQZFXL._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'o-ego-e-seu-inimigo',
    title: 'O ego é seu inimigo: Como dominar seu pior adversário',
    manufacturer: 'Intrínseca',
    stars: 4.7,
    description:
      'O ego pode se torar prejudicial ao sucesso e ao desenvolvimento pessoal. Fazer ou ser, é o questionamento explorado por Ryan Holiday aqui. Aprenda a lidar com o ego e a viver uma vida mais plena.',
    url: 'https://amzn.to/3tFtLxH',
    image: 'https://m.media-amazon.com/images/I/61wr4eRbOUL._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'antifragil',
    title: 'Antifrágil: Coisas que se beneficiam com o caos',
    manufacturer: 'BestSeller',
    stars: 4.7,
    description:
      'O caos é a regra no mundo, as dificuldades são uma escada. Por que você está assustado com o que é natural? Nassim Taleb nos ensina a ser antifrágil, a prosperar no caos.',
    url: 'https://amzn.to/3MaTioZ',
    image: 'https://m.media-amazon.com/images/I/71VU8IrbChL._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'cosmos',
    title: 'Cosmos',
    manufacturer: 'Companhia das Letras',
    stars: 4.9,
    description:
      'Livro obrigatório. Carl Sagan nos leva a uma viagem pelo espaço e pelo tempo. A série de TV é um clássico, e o livro é uma obra-prima. Aprenda sobre a ciência, a vida e o universo. Aprenda a ser humilde e a respeitar a Natureza. Prefácio de Neil deGrasse Tyson.',
    url: 'https://amzn.to/3Q2FCxb',
    image: 'https://m.media-amazon.com/images/I/71zVhbnKmfL._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'sapiens',
    title: 'Sapiens: Uma breve história da humanidade',
    manufacturer: 'Companhia das Letras',
    stars: 4.8,
    description:
      'Starter pack da vida na Terra. Uma viagem na história e no processo de evolução humana. O trunfo é a didática de Harari. Mas cuidado, a narrativa ocidentalista que saímos da "barbárie" para "civilização", pode acabar por binariamente ignorar a cosmovisão dos povos originários - que como lembra Krenak, vivem em harmonia com o Planeta há milênios. Ainda assim, é um livro indispensável, que nos faz refletir sobre nós.',
    url: 'https://amzn.to/3WN4Gxm',
    image: 'https://m.media-amazon.com/images/I/71-ghLb8qML._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'ideias-para-adiar-o-fim-do-mundo',
    title: 'Ideias para adiar o fim do mundo',
    manufacturer: 'Companhia das Letras',
    stars: 4.8,
    description:
      'Ailton Krenak nos fala, com uma beleza e sinceridade ímpar, que não somos um sistema diferente da Natureza - nós somos a Natureza. Podemos nos reconciliar com a Terra? Os povos originários têm muito a nos ensinar.',
    url: 'https://amzn.to/3QovUqh',
    image: 'https://m.media-amazon.com/images/I/71BnFkpryFL._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'o-mundo-assombrado-pelos-demonios',
    title: 'O mundo assombrado pelos demônios',
    manufacturer: 'Companhia das Letras',
    stars: 4.8,
    description:
      'A ciência é uma vela no escuro? Falsas crenças existem há séculos. Carl Sagan elegantemente divulga a ciência como a melhor arma para combater negacionistas e charlatões - em todas as esferas, políticas e religiosas - e sermos seres críticos.',
    url: 'https://amzn.to/45FOdeY',
    image: 'https://m.media-amazon.com/images/I/9165ewWUEPL._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'a-navalha-de-ockham',
    title:
      'A navalha de Ockham: O princípio filosófico que libertou a ciência e ajudou a explicar o universo',
    stars: 4.7,
    description:
      'O princípio de Ockham é um dos pilares da ciência. A navalha de Ockham é um guia para a vida e para a ciência. Aprenda a simplificar e a encontrar a verdade. Seria a simplicidade a chave para a verdade?',
    url: 'https://amzn.to/3ypapz7',
    image: 'https://m.media-amazon.com/images/I/71HS120qxOL._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'uma-breve-historia-do-tempo',
    title: 'Uma breve história do tempo',
    manufacturer: 'Intrínseca',
    stars: 4.8,
    description:
      'Ele nos governa. Nem variável, nem constante, o tempo é uma dimensão cujo fluxo pode ser influenciado pela velocidade e pela gravidade. Conceitos complexos de física e astronomia de forma simples. Para sempre Stephen Hawking!',
    url: 'https://amzn.to/3Q2FCxb',
    image: 'https://m.media-amazon.com/images/I/61AaXcdHXKS._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'se-quiser-mudar-o-mundo',
    title: 'Se quiser mudar o mundo: Um guia político para quem se importa',
    manufacturer: 'Planeta',
    stars: 4.9,
    description:
      'Sabrina Fernandes nos ensina a sermos agentes de mudança. A política não é só para políticos. Aprenda a ser um cidadão ativo e a lutar por um mundo melhor. Um amigo me presenteou, e eu indico. Muitas das mudanças que queremos ver no mundo, começam antes por nós.',
    url: 'https://amzn.to/3rR2qbn',
    image: 'https://m.media-amazon.com/images/I/717zRJ20C2L._SY522_.jpg',
    category: 'Livros',
  },
  //   {
  //     title: 'O Capital no Século XXI',
  //     stars: 4.6,
  //     description:
  //       'Thomas Piketty nos mostra, com dados, como a desigualdade é inerente ao capitalismo. E como a concentração de riqueza é um problema para a democracia. O que podemos fazer para mudar isso? Esse livro não é sobre Marxismo, mas sobre a realidade. Entender a relação entre capital, riqueza e renda no sistema capitalista e como a economia não é uma ciência exata, sendo melhor compreendida como economia política.',
  //     url: 'https://amzn.to/45FQ9Eg',
  //     image: 'https://m.media-amazon.com/images/I/717SN1VmpSS._SY522_.jpg',
  //     category: 'Livros',
  //   },
  {
    slug: 'amor-liquido',
    title: 'Amor líquido: Sobre a fragilidade dos laços humanos',
    manufacturer: 'Zahar',
    stars: 4.7,
    description:
      'Vivemos em tempos líquidos, principalmente na internet. A modernidade líquida de Zygmunt Bauman nos mostra como as relações humanas são cada vez mais efêmeras e descartáveis. Como podemos construir relações mais sólidas e duradouras? Bauman nos ajuda a entender.',
    url: 'https://amzn.to/3Ft6e5L',
    image: 'https://m.media-amazon.com/images/I/61H-WiwbS5L._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'ensaio-sobre-a-cegueira',
    title: 'Ensaio sobre a cegueira',
    manufacturer: 'Companhia das Letras',
    stars: 4.8,
    description:
      'José Saramago nos mostra por uma ficção avassaladora e premiada, como a humanidade é cega para o sofrimento do outro - e como podemos ser melhores.',
    url: 'https://amzn.to/48YQQLZ',
    image: 'https://m.media-amazon.com/images/I/71Hr1-by3UL._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'a-hora-da-estrela',
    title: 'A hora da estrela',
    manufacturer: 'Rocco',
    stars: 4.7,
    description:
      'Clarice Lispector nos leva a conhecer Macabéa, uma nordestina que migra para o Rio de Janeiro. A história de uma vida simples e sem sentido, mas que nos faz refletir sobre a existência e a solidão. Um clássico da literatura brasileira.',
    url: 'https://amzn.to/3K8pGqJ',
    image: 'https://m.media-amazon.com/images/I/61TaHURu27L._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'o-homem-mais-rico-da-babilonia',
    title: 'O homem mais rico da Babilônia ',
    manufacturer: 'HarperCollins',
    stars: 4.9,
    description:
      'Clássico da literatura financeira. Ensina a administrar o dinheiro e a investir com sabedoria, para multiplicar riqueza e solucionar problemas financeiros. "O dinheiro é um bom servo, mas um mau mestre". Com mais de 2 milhões de exemplares vendidos.',
    url: 'https://amzn.to/44raWMR',
    image: 'https://m.media-amazon.com/images/I/81ehX6Quw2L._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'principios-de-ray-dalio',
    title: 'Princípios de Ray Dalio',
    manufacturer: 'Intrínseca',
    stars: 4.8,
    description:
      'Ray Dalio é um dos maiores investidores do mundo. Nesse livro nos ensina a importância de ter princípios e valores para alcançar o sucesso.',
    url: 'https://amzn.to/3QT7fdg',
    image: 'https://m.media-amazon.com/images/I/41sa7rEzGJL._SY445_SX342_.jpg',
    category: 'Livros',
  },
  {
    slug: 'a-arte-da-guerra',
    title: 'A Arte da Guerra',
    manufacturer: 'Jardim dos Livros',
    stars: 4.6,
    description:
      'Clássico da estratégia militar. "Se você conhece o inimigo e a si mesmo, não precisa temer o resultado de cem batalhas. Se você se conhece mas não o inimigo, para cada vitória sofrerá também uma derrota. Se você não conhece nem o inimigo nem a si, perderá todas as batalhas". Sun Tzu tem ensinamentos para aplicar em qualquer área da vida!',
    url: 'https://amzn.to/3Fmkptn',
    image: 'https://m.media-amazon.com/images/I/71ykI7h--qL._SY522_.jpg',
    category: 'Livros',
  },
  {
    slug: 'box-grandes-mestres-do-estoicismo',
    title: 'Box Grandes Mestres do Estoicismo',
    manufacturer: 'Edipro',
    stars: 4.8,
    description:
      'Estoicismo é uma filosofia (antes de Cristo), que ensina a ser mais resiliente e feliz. Eu falo "Hey Hey Epiteto não te bate com a realidade, domina ela!" e estoicos dizem (de forma mais bonita): "Não é o que acontece com você, mas como você reage a isso que importa". Ensinamentos valiosos e atemporais.',
    url: 'https://amzn.to/45JIIMq',
    image: 'https://m.media-amazon.com/images/I/51C7ww6AYCL._SY522_.jpg',
    category: 'Livros',
  },
]

export function getProduct(slug: string): Product | undefined {
  return productsBR.find((product) => product.slug === slug)
}
