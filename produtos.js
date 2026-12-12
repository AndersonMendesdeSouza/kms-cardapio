// Traçados SVG compartilhados entre os botões e os títulos das seções.
const iconesCategorias = {
  prato: 'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM18 5a9 9 0 0 1 0 14M6 5a9 9 0 0 0 0 14M2 3v5m3-5v5M2 6h3M3.5 8v13M22 3v18m0-18c-3 3-3 7 0 7',
  estrela: 'm12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z',
  garrafa: 'M10 3h4m-4 3h4m-4-3v5l-3 4v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-8l-3-4V3M7 14h10M7 18h10',
  lata: 'M7 4c0-2 10-2 10 0v16c0 2-10 2-10 0V4Zm0 1c2 1 8 1 10 0M7 19c2-1 8-1 10 0M10 10h4m-4 3h4',
  caneca: 'M5 7h12v14H5V7Zm12 2h2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M8 10v8m5-8v8M5 7a2 2 0 1 1 0-4 3 3 0 0 1 5-1 3 3 0 0 1 5 1 2 2 0 1 1 2 4',
  petiscos: 'm5 12 2 9h10l2-9H5Zm3 0L6 5l3-1 2 8m1 0V2h3v10m1 0 2-7 3 1-2 6M9 15l1 3m4-3-1 3',
  espeto: 'M3 21 21 3M6 14l4 4m0-8 4 4m0-8 4 4M5 15l3-3 4 4-3 3-4-4Zm4-4 3-3 4 4-3 3-4-4Zm4-4 3-3 4 4-3 3-4-4Z',
  tigela: 'M3 12h18l-4 9H7l-4-9Zm3 0C2 7 7 4 10 8m-1 4c-3-7 2-12 5-5m-1 5c0-7 7-9 7-4l-2 4',
  refeicao: 'M3 17h18M5 17a7 7 0 0 1 14 0M12 10V7m-2 0h4M5 21h14',
  drink: 'M3 4h18L12 14 3 4Zm9 10v7m-4 0h8M6 8h12m-4-2 3-4',
  copo: 'M6 4h12l-2 17H8L6 4Zm1 6h10m-7 4h4',
  bebida: 'M6 7h12l-2 14H8L6 7Zm-1 0h14M7 4h10m-4 9V3l5-1',
  suco: 'M5 7h12l-2 14H7L5 7Zm7 9V3l6-1m-1 5a4 4 0 1 0-4-4',
  doce: 'm7 8 10 2-1 7-10-2 1-7Zm0 0L3 4 2 9l4 6m11-5 4-3 1 5-6 5',
  sobremesa: 'M4 18h16M6 18l2-10h8l2 10M8 8c0-3 8-3 8 0M12 5V3m-4 8h8',
};

const categorias = [
  { id: 'todos', nome: 'Tudo', icone: 'prato' },
  { id: 'destaques', nome: 'Destaques', icone: 'estrela' },
  { id: 'cervejas-garrafa', nome: 'Cervejas Garrafa', icone: 'garrafa' },
  { id: 'cervejas-lata', nome: 'Cervejas Lata', icone: 'lata' },
  { id: 'cervejas-long-neck', nome: 'Cervejas Long Neck', icone: 'garrafa' },
  { id: 'chopp', nome: 'Chopp', icone: 'caneca' },
  { id: 'petiscos', nome: 'Petiscos', icone: 'petiscos' },
  { id: 'chapa', nome: 'Chapa Quente', icone: 'espeto' },
  { id: 'guarnicoes', nome: 'Guarnições', icone: 'tigela' },
  { id: 'janta', nome: 'Jantinhas', icone: 'refeicao' },
  { id: 'drinks', nome: 'Drinks', icone: 'drink' },
  { id: 'shot', nome: 'Shots', icone: 'copo' },
  { id: 'dose', nome: 'Doses', icone: 'copo' },
  { id: 'bebidas', nome: 'Bebidas', icone: 'bebida' },
  { id: 'sucos', nome: 'Sucos', icone: 'suco' },
  { id: 'baladeiros', nome: 'Baleiros', icone: 'doce' },
  { id: 'sobremesas', nome: 'Sobremesas', icone: 'sobremesa' },
];

const produtos = [
  // {
  //   id: 88,
  //   nome: 'Galinhada',
  //   descricao: 'Deliciosa galinhada com arroz bem temperado, pedaços suculentos de frango e aquele sabor irresistível de comida caseira!',
  //   preco: 23.99,
  //   categoria: 'janta',
  //   selo: 'MAIS PEDIDO',
  //   destaque: true,
  //   promocao: true,
  //   imagem: 'assets/chapa/galinhada.png'
  // },
  {
    id: 0,
    nome: 'Heineken 600 ml',
    descricao: 'Cerveja puro malte, refrescante e de sabor marcante.',
    preco: 15.90,
    categoria: 'cervejas-garrafa',
    destaque: false,
    promocao: true,
    imagem: './assets/cervejas/cervejas-garrafa/heineken.png'
  },
  {
    id: 3,
    nome: 'Corona Extra 600 ml',
    descricao: 'Cerveja leve, suave e refrescante, com sabor delicado.',
    preco: 16.90,
    categoria: 'cervejas-garrafa',
    destaque: false,
    promocao: false,
    imagem: './assets/cervejas/cervejas-garrafa/corona.png'
  },
  {
    id: 91,
    nome: 'Stella Artois Pure Gold',
    descricao: 'Cerveja puro malte, leve e refrescante, com sabor suave e equilibrado. Sem glúten e com menos calorias.',
    preco: 16.90,
    categoria: 'cervejas-garrafa',
    destaque: false,
    promocao: false,
    imagem: './assets/cervejas/cervejas-garrafa/stella-pure-gold.png'
  },
  {
    id: 5,
    nome: 'Antarctica Original 600 ml',
    descricao: 'Cerveja tradicional, de sabor encorpado e amargor equilibrado.',
    preco: 14.90,
    categoria: 'cervejas-garrafa',
    destaque: false,
    promocao: false,
    imagem: './assets/cervejas/cervejas-garrafa/original.png'
  },
  {
    id: 1,
    nome: 'Brahma 600 ml',
    descricao: 'Cerveja gelada, leve e refrescante, com sabor equilibrado e aquele gostinho clássico de Brahma.',
    preco: 12.90,
    categoria: 'cervejas-garrafa',
    destaque: false,
    promocao: true,
    imagem: './assets/cervejas/cervejas-garrafa/brahma.png'
  },
  {
    id: 2,
    nome: 'Amstel 600 ml',
    descricao: 'Cerveja puro malte, equilibrada e de sabor suave.',
    preco: 12.90,
    categoria: 'cervejas-garrafa',
    destaque: false,
    promocao: true,
    imagem: './assets/cervejas/cervejas-garrafa/amstel.png'
  },
  {
    id: 4,
    nome: 'Antarctica 600 ml',
    descricao: 'Cerveja clássica, leve e refrescante, ideal para bons momentos.',
    preco: 12.90,
    categoria: 'cervejas-garrafa',
    destaque: false,
    promocao: true,
    imagem: './assets/cervejas/cervejas-garrafa/antarctica.png'
  },
  {
    id: 6,
    nome: 'Skol 600 ml',
    descricao: 'Cerveja leve, suave e refrescante, perfeita para compartilhar.',
    preco: 12.90,
    categoria: 'cervejas-garrafa',
    destaque: false,
    promocao: true,
    imagem: './assets/cervejas/cervejas-garrafa/skol.png'
  },

  // CERVEJAS LATA
  {
    id: 7,
    nome: 'Heineken 269 ml',
    descricao: 'Cerveja puro malte, refrescante e de sabor marcante.',
    preco: 7.00,
    categoria: 'cervejas-lata',
    destaque: false,
    promocao: false,
    imagem: './assets/cervejas/cervejas-lata/heineken.png'
  },
  {
    id: 8,
    nome: 'Heineken 0.0 269 ml',
    descricao: 'Todo o sabor de Heineken, sem álcool.',
    preco: 7.00,
    categoria: 'cervejas-lata',
    destaque: false,
    promocao: false,
    imagem: './assets/cervejas/cervejas-lata/heineken-zero.png'
  },
  {
    id: 9,
    nome: 'Amstel 269 ml',
    descricao: 'Cerveja puro malte, equilibrada e de sabor suave.',
    preco: 5.00,
    categoria: 'cervejas-lata',
    destaque: false,
    promocao: false,
    imagem: './assets/cervejas/cervejas-lata/amstel.png'
  },
  {
    id: 10,
    nome: 'Antarctica 269 ml',
    descricao: 'Cerveja clássica, leve e refrescante, ideal para bons momentos.',
    preco: 5.00,
    categoria: 'cervejas-lata',
    destaque: false,
    promocao: false,
    imagem: './assets/cervejas/cervejas-lata/antartica.png'
  },
  {
    id: 11,
    nome: 'Antarctica Original 269 ml',
    descricao: 'Cerveja tradicional, de sabor encorpado e amargor equilibrado.',
    preco: 6.00,
    categoria: 'cervejas-lata',
    destaque: false,
    promocao: false,
    imagem: './assets/cervejas/cervejas-lata/original.png'
  },
  {
    id: 12,
    nome: 'Skol 269 ml',
    descricao: 'Cerveja leve, suave e refrescante, perfeita para compartilhar.',
    preco: 5.00,
    categoria: 'cervejas-lata',
    destaque: false,
    promocao: false,
    imagem: './assets/cervejas/cervejas-lata/skol.png'
  },

  // CERVEJAS LONG NECK
  {
    id: 13,
    nome: 'Heineken 330 ml',
    descricao: 'Cerveja puro malte, refrescante e de sabor marcante.',
    preco: 10.00,
    categoria: 'cervejas-long-neck',
    destaque: false,
    promocao: false,
    imagem: './assets/cervejas/cervejas-long-neck/heineken.png'
  },
  {
    id: 14,
    nome: 'Heineken 0.0 330 ml',
    descricao: 'Todo o sabor de Heineken, sem álcool.',
    preco: 10.00,
    categoria: 'cervejas-long-neck',
    destaque: false,
    promocao: false,
    imagem: './assets/cervejas/cervejas-long-neck/heineken-zero.png'
  },
  {
    id: 15,
    nome: 'Corona Extra 330 ml',
    descricao: 'Cerveja leve, suave e refrescante.',
    preco: 10.00,
    categoria: 'cervejas-long-neck',
    destaque: false,
    promocao: false,
    imagem: './assets/cervejas/cervejas-long-neck/corona-extra.png'
  },
  {
    id: 16,
    nome: 'Ice 330 ml',
    descricao: 'Bebida leve e refrescante, perfeita para qualquer ocasião.',
    preco: 13.00,
    categoria: 'cervejas-long-neck',
    destaque: false,
    promocao: false,
    imagem: './assets/cervejas/cervejas-long-neck/ICE.png'
  },
  {
    id: 17,
    nome: 'Império Ultra 330 ml',
    descricao: 'Cerveja leve, refrescante e com baixo teor de carboidratos.',
    preco: 10.00,
    categoria: 'cervejas-long-neck',
    destaque: false,
    promocao: false,
    imagem: './assets/cervejas/cervejas-long-neck/imperio.png'
  },
  {
    id: 18,
    nome: 'Michelob Ultra 330 ml',
    descricao: 'Cerveja premium, leve e de sabor suave.',
    preco: 10.00,
    categoria: 'cervejas-long-neck',
    destaque: false,
    promocao: false,
    imagem: './assets/cervejas/cervejas-long-neck/michelob.png'
  },

  // CHOPP
  {
    id: 19,
    nome: 'Chopp Brahma',
    descricao: 'Cerveja leve, suave e refrescante, perfeita para compartilhar.',
    preco: 9.90,
    categoria: 'chopp',
    destaque: false,
    promocao: true,
    imagem: './assets/cervejas/cervejas-lata/chopp.png'
  },

  // PETISCOS
  {
    id: 20,
    nome: 'Almôndegas com mandioca',
    descricao: 'Almôndegas suculentas acompanhadas de mandioca macia e saborosa.',
    preco: 35.00,
    categoria: 'petiscos',
    destaque: false,
    promocao: false,
    selo: 'MAIS PEDIDO',
    imagem: './assets/petiscos/almondegasmandioca.png'
  },
  {
    id: 21,
    nome: 'Abacaxi com pinga e limão',
    descricao: 'Abacaxi refrescante com o toque marcante da pinga e do limão.',
    preco: 18.00,
    categoria: 'petiscos',
    destaque: false,
    promocao: false,
    selo: 'FAVORITO',
    imagem: './assets/petiscos/abacaxipinga.png'
  },
  {
    id: 22,
    nome: 'Batata frita tradicional',
    descricao: 'Batatas douradinhas, crocantes por fora e macias por dentro.',
    preco: 33.00,
    adicional: { nome: 'Maionese', preco: 3.00 },
    categoria: 'petiscos',
    destaque: false,
    promocao: false,
    selo: 'CROCANTE',
    imagem: './assets/petiscos/batatatradicional.png'
  },
  {
    id: 23,
    nome: 'Batata frita Arena',
    descricao: 'Nossa batata frita especial, preparada com muito sabor para compartilhar.',
    preco: 38.00,
    categoria: 'petiscos',
    adicional: { nome: 'Maionese', preco: 3.00 },
    destaque: true,
    promocao: false,
    selo: 'CROCANTE',
    imagem: './assets/petiscos/batataarena.jpg'
  },
  {
    id: 24,
    nome: 'Bolinho de carne-seca',
    descricao: 'Bolinhos dourados e crocantes com recheio saboroso de carne-seca.',
    preco: 35.00,
    categoria: 'petiscos',
    adicional: { nome: 'Maionese', preco: 3.00 },
    destaque: false,
    promocao: false,
    selo: 'CROCANTE',
    imagem: './assets/petiscos/bolinhocarneseca.jpg'
  },
  {
    id: 25,
    nome: 'Frango a passarinho',
    descricao: 'Pedaços de frango bem temperados, fritinhos e irresistivelmente crocantes.',
    preco: 39.00,
    categoria: 'petiscos',
    destaque: false,
    promocao: false,
    selo: 'ESPECIAL',
    imagem: './assets/petiscos/frangopassarinho.png'
  },
  {
    id: 26,
    nome: 'Fígado acebolado',
    descricao: 'Fígado macio e bem temperado, acompanhado de cebolas refogadas.',
    preco: 28.00,
    categoria: 'petiscos',
    destaque: false,
    promocao: false,
    selo: 'SABOROSO',
    imagem: './assets/petiscos/figadoacebolado.png'
  },
  {
    id: 27,
    nome: 'Fígado acebolado com jiló',
    descricao: 'Fígado suculento com cebolas refogadas e o sabor especial do jiló.',
    preco: 35.00,
    categoria: 'petiscos',
    destaque: false,
    promocao: false,
    selo: 'ESPECIAL',
    imagem: './assets/petiscos/figadoaceboladojilo.png'
  },
  {
    id: 28,
    nome: 'Filé de tilápia',
    descricao: 'Filés de tilápia douradinhos, macios por dentro e crocantes por fora.',
    preco: 55.00,
    categoria: 'petiscos',
    destaque: false,
    promocao: true,
    imagem: './assets/petiscos/filetilapia.jpg'
  },
  {
    id: 29,
    nome: 'Pastelzinho de carne e queijo',
    descricao: 'Pastéis crocantes com recheio delicioso de carne e queijo derretido.',
    preco: 40.00,
    adicional: { nome: 'Maionese', preco: 3.00 },
    categoria: 'petiscos',
    destaque: false,
    promocao: false,
    selo: 'CROCANTE',
    imagem: './assets/petiscos/pastelzinhocarnequeijo.jpg'
  },
  {
    id: 30,
    nome: 'Salada de jiló',
    descricao: 'Jiló temperadinho, combinado com ingredientes frescos e muito sabor.',
    preco: 23.00,
    categoria: 'petiscos',
    destaque: false,
    promocao: false,
    selo: 'REFRESCANTE',
    imagem: './assets/petiscos/saladadejilo.png'
  },
  {
    id: 31,
    nome: 'Tábua de frios',
    descricao: 'Uma seleção especial de frios e queijos, perfeita para compartilhar.',
    preco: 68.00,
    categoria: 'petiscos',
    destaque: false,
    promocao: false,
    selo: 'PARA COMPARTILHAR',
    imagem: './assets/petiscos/tabuadefrios.jpg'
  },
  {
    id: 32,
    nome: 'Tomate tira-gosto',
    descricao: 'Tomates fresquinhos e bem temperados, um tira-gosto leve e saboroso.',
    preco: 18.00,
    categoria: 'petiscos',
    destaque: false,
    promocao: false,
    selo: 'REFRESCANTE',
    imagem: './assets/petiscos/tomatetiragosto.jpg'
  },

  // CHAPA QUENTE
  {
    id: 33,
    nome: 'Picanha na chapa',
    descricao: 'Picanha suculenta e bem temperada, servida na chapa quente, com sabor irresistível.',
    preco: 109.90,
    categoria: 'chapa',
    selo: 'DELICIOSO',
    destaque: true,
    promocao: false,
    imagem: 'assets/chapa/picanhachapa.jpg'
  },
  {
    id: 34,
    nome: 'Contrafilé na chapa',
    descricao: 'Contrafilé macio e suculento, preparado na chapa quente e servido no ponto certo.',
    preco: 89.90,
    categoria: 'chapa',
    destaque: true,
    promocao: false,
    imagem: 'assets/chapa/contrafilechapa.jpg'
  },

  // GUARNIÇÕES
  {
    id: 35,
    nome: 'Arroz branco',
    descricao: 'Arroz branquinho, soltinho e fresquinho, perfeito para acompanhar sua refeição.',
    preco: 12.00,
    categoria: 'guarnicoes',
    destaque: true,
    promocao: false,
    imagem: 'assets/chapa/arroz.jpg'
  },
  {
    id: 36,
    nome: 'Feijão tropeiro',
    descricao: 'Feijão tropeiro bem temperado, com farofa e aquele sabor especial da comida caseira.',
    preco: 23.00,
    categoria: 'guarnicoes',
    destaque: false,
    promocao: false,
    imagem: 'assets/chapa/feijao.jpg'
  },
  {
    id: 37,
    nome: 'Mandioca cozida',
    descricao: 'Mandioca cozida no ponto certo, macia e saborosa, ideal para acompanhar qualquer prato.',
    preco: 10.00,
    categoria: 'guarnicoes',
    destaque: false,
    promocao: false,
    imagem: 'assets/chapa/mandioca.jpg'
  },
  {
    id: 38,
    nome: 'Vinagrete',
    descricao: 'Combinação refrescante de tomate, cebola e temperos frescos.',
    preco: 12.00,
    categoria: 'guarnicoes',
    destaque: false,
    promocao: false,
    imagem: 'assets/chapa/vinagrete.jpg'
  },

  // JANTINHAS
  {
    id: 39,
    nome: 'Jantinha completa',
    descricao: 'Uma refeição caprichada com arroz, feijão, espetinho suculento e salada fresquinha.',
    preco: 28.00,
    categoria: 'janta',
    destaque: false,
    promocao: true,
    imagem: 'assets/chapa/jantinha.jpg'
  },
  {
    id: 40,
    nome: 'Espeto simples',
    descricao: 'Espetinho bem temperado, assado na brasa e cheio de sabor.',
    preco: 12.00,
    categoria: 'janta',
    destaque: false,
    promocao: false,
    imagem: 'assets/chapa/espetosimples.jpg'
  },
  {
    id: 41,
    nome: 'Espeto com mandioca',
    descricao: 'Espetinho de carne suculento acompanhado de mandioca macia e saborosa.',
    preco: 14.00,
    categoria: 'janta',
    destaque: false,
    promocao: false,
    imagem: 'assets/chapa/espetomandioca.png'
  },

  // DRINKS
  {
    id: 42,
    nome: 'Arena 43',
    descricao: 'Drink especial com Licor 43, sabor suave, adocicado e refrescante.',
    preco: 39.00,
    categoria: 'drinks',
    destaque: true,
    promocao: false,
    imagem: './assets/drinks/arena.jpg'
  },
  {
    id: 43,
    nome: 'Aperol Spritz',
    descricao: 'Combinação refrescante de Aperol, espumante e água com gás, finalizada com laranja.',
    preco: 25.00,
    categoria: 'drinks',
    destaque: false,
    promocao: false,
    imagem: './assets/drinks/aperolspritz.jpg'
  },
  {
    id: 44,
    nome: 'Caipifruta de limão-taiti',
    descricao: 'Drink refrescante com limão-taiti, gelo e um toque cítrico irresistível.',
    preco: 21.90,
    categoria: 'drinks',
    destaque: false,
    promocao: false,
    imagem: './assets/drinks/caipilimao.png'
  },
  {
    id: 45,
    nome: 'Caipifruta de morango e maracujá',
    descricao: 'Combinação tropical de morango e maracujá, com sabor frutado e refrescante.',
    preco: 21.90,
    categoria: 'drinks',
    destaque: false,
    promocao: false,
    imagem: './assets/drinks/caipifrutamorangomaracuja.jpg'
  },
  {
    id: 46,
    nome: 'Cozumel',
    descricao: 'Drink refrescante com cerveja, limão e borda de sal, perfeito para quem gosta de sabores cítricos.',
    preco: 15.00,
    categoria: 'drinks',
    destaque: false,
    promocao: false,
    imagem: './assets/drinks/cozumel.png'
  },
  {
    id: 47,
    nome: 'Moscow Mule',
    descricao: 'Drink clássico com vodka, limão e gengibre, servido bem gelado.',
    preco: 25.00,
    categoria: 'drinks',
    destaque: false,
    promocao: false,
    imagem: './assets/drinks/moscow.png'
  },
  {
    id: 48,
    nome: 'Preparo de Cozumel',
    descricao: 'Preparo especial com limão e sal, ideal para transformar sua cerveja em um delicioso Cozumel.',
    preco: 8.00,
    categoria: 'drinks',
    destaque: false,
    promocao: false,
    imagem: './assets/drinks/preparo.png'
  },
  {
    id: 49,
    nome: 'Tropical Gin',
    descricao: 'Gin combinado com notas cítricas e ingredientes refrescantes, perfeito para qualquer ocasião.',
    preco: 28.00,
    categoria: 'drinks',
    destaque: false,
    promocao: false,
    imagem: './assets/drinks/tropicalgin.png'
  },

  // SHOTS
  {
    id: 50,
    nome: 'Shot Arena',
    descricao: 'Dose especial da casa, com sabor marcante e um toque exclusivo do Arena.',
    preco: 15.00,
    categoria: 'shot',
    destaque: false,
    promocao: false,
    imagem: './assets/drinks/shotarena.jpg'
  },

  // DOSES
  {
    id: 51,
    nome: 'Ballena',
    descricao: 'Vodka de sabor suave e marcante, ideal para apreciar bem gelada.',
    preco: 15.00,
    categoria: 'dose',
    destaque: false,
    promocao: false,
    imagem: './assets/doses/ballena.png'
  },
  {
    id: 52,
    nome: 'Campari',
    descricao: 'Aperitivo italiano de sabor intenso e levemente amargo, com notas de ervas e frutas.',
    preco: 13.00,
    categoria: 'dose',
    destaque: false,
    promocao: false,
    imagem: './assets/doses/campari.png'
  },
  {
    id: 53,
    nome: 'Cabaré',
    descricao: 'Cachaça de sabor marcante e aroma especial, perfeita para apreciar em uma boa dose.',
    preco: 10.00,
    categoria: 'dose',
    destaque: false,
    promocao: false,
    imagem: './assets/doses/cabare.png'
  },
  {
    id: 54,
    nome: 'Chivas',
    descricao: 'Whisky escocês de 12 anos, com sabor suave, encorpado e notas de mel e frutas.',
    preco: 18.00,
    categoria: 'dose',
    destaque: false,
    promocao: false,
    imagem: './assets/doses/chivas.png'
  },
  {
    id: 55,
    nome: 'Jose Cuervo',
    descricao: 'Tequila mexicana de sabor marcante, com notas suaves de agave.',
    preco: 16.00,
    categoria: 'dose',
    destaque: false,
    promocao: false,
    imagem: './assets/doses/josecuervo.jpg'
  },
  {
    id: 56,
    nome: 'Licor 43',
    descricao: 'Licor espanhol de sabor doce e suave, com notas de baunilha e especiarias.',
    preco: 16.00,
    categoria: 'dose',
    destaque: false,
    promocao: false,
    imagem: './assets/doses/licor43.jpg'
  },
  {
    id: 57,
    nome: 'Old Parr',
    descricao: 'Whisky escocês de 12 anos, encorpado e equilibrado, com notas amadeiradas.',
    preco: 18.00,
    categoria: 'dose',
    destaque: false,
    promocao: false,
    imagem: './assets/doses/oldparr.jpg'
  },
  {
    id: 58,
    nome: 'Smirnoff',
    descricao: 'Vodka clássica de sabor suave e equilibrado, perfeita para apreciar gelada.',
    preco: 12.00,
    categoria: 'dose',
    destaque: false,
    promocao: false,
    imagem: './assets/doses/smirnoff.jpg'
  },


  // BEBIDAS SEM ÁLCOOL
  {
    id: 59,
    nome: 'Água Mineral com Gás',
    descricao: 'Água mineral gaseificada, leve e refrescante. Servida gelada.',
    preco: 5.00,
    categoria: 'bebidas',
    destaque: false,
    promocao: false,
    imagem: './assets/bebidas/agua-com-gas.png'
  },
  {
    id: 60,
    nome: 'Água Mineral sem Gás',
    descricao: 'Água mineral natural, ideal para hidratar e refrescar.',
    preco: 4.00,
    categoria: 'bebidas',
    destaque: false,
    promocao: false,
    imagem: './assets/bebidas/agua-sem-gas.png'
  },
  {
    id: 61,
    nome: 'Água Tônica',
    descricao: 'Bebida gaseificada com sabor levemente amargo e refrescante.',
    preco: 8.00,
    categoria: 'bebidas',
    destaque: false,
    promocao: false,
    imagem: './assets/bebidas/agua-tonica.png'
  },
  {
    id: 62,
    nome: 'Coca-Cola',
    descricao: 'Refrigerante Coca-Cola original, servido bem gelado em lata.',
    preco: 6.00,
    categoria: 'bebidas',
    destaque: false,
    promocao: false,
    imagem: './assets/bebidas/coca-cola.png'
  },
  {
    id: 63,
    nome: 'Coca-Cola Zero',
    descricao: 'Todo o sabor de Coca-Cola, sem açúcar. Servida gelada em lata.',
    preco: 6.00,
    categoria: 'bebidas',
    destaque: false,
    promocao: false,
    imagem: './assets/bebidas/coca-cola-zero.png'
  },
  {
    id: 64,
    nome: 'Energético Red Bull',
    descricao: 'Energético Red Bull tradicional, servido gelado em lata.',
    preco: 15.00,
    categoria: 'bebidas',
    destaque: false,
    promocao: false,
    imagem: './assets/bebidas/red-bull.png'
  },
  {
    id: 65,
    nome: 'Extra Power',
    descricao: 'Bebida energética de sabor marcante, ideal para dar mais disposição.',
    preco: 10.00,
    categoria: 'bebidas',
    destaque: false,
    promocao: false,
    imagem: './assets/bebidas/extra-power.png'
  },
  {
    id: 66,
    nome: 'Fanta Laranja',
    descricao: 'Refrigerante sabor laranja, doce, gaseificado e refrescante.',
    preco: 6.00,
    categoria: 'bebidas',
    destaque: false,
    promocao: false,
    imagem: './assets/bebidas/fanta-laranja.png'
  },
  {
    id: 67,
    nome: 'Gatorade',
    descricao: 'Bebida isotônica que ajuda na reposição de líquidos e eletrólitos.',
    preco: 10.00,
    categoria: 'bebidas',
    destaque: false,
    promocao: false,
    imagem: './assets/bebidas/gatorade.png'
  },
  {
    id: 68,
    nome: 'Guaraná Antarctica',
    descricao: 'Refrigerante brasileiro com o sabor tradicional do guaraná.',
    preco: 6.00,
    categoria: 'bebidas',
    destaque: false,
    promocao: false,
    imagem: './assets/bebidas/guarana-antartica.png'
  },
  {
    id: 69,
    nome: 'H2OH! Limão',
    descricao: 'Bebida gaseificada com sabor suave de limão, leve e refrescante.',
    preco: 7.00,
    categoria: 'bebidas',
    destaque: false,
    promocao: false,
    imagem: './assets/bebidas/h2o-tradicional.png'
  },
  {
    id: 70,
    nome: 'H2OH! Limoneto',
    descricao: 'Bebida gaseificada com sabor cítrico de limão, ideal para refrescar.',
    preco: 7.00,
    categoria: 'bebidas',
    destaque: false,
    promocao: false,
    imagem: './assets/bebidas/h2o-limoneto.png'
  },

  // SUCOS NATURAIS
  {
    id: 71,
    nome: 'Suco de Laranja',
    descricao: 'Suco natural de laranja, preparado com frutas frescas. Sabor cítrico, doce e refrescante.',
    preco: 12.00,
    categoria: 'sucos',
    destaque: false,
    promocao: false,
    imagem: './assets/sucos/suco-laranja.png'
  },
  {
    id: 72,
    nome: 'Suco de Limão',
    descricao: 'Suco natural de limão, preparado na hora. Leve, cítrico e muito refrescante.',
    preco: 12.00,
    categoria: 'sucos',
    destaque: false,
    promocao: false,
    imagem: './assets/sucos/suco-limao.png'
  },
  {
    id: 73,
    nome: 'Suco de Maracujá',
    descricao: 'Suco de maracujá com sabor tropical, equilibrando a doçura e a acidez da fruta.',
    preco: 12.00,
    categoria: 'sucos',
    destaque: false,
    promocao: false,
    imagem: './assets/sucos/suco-maracuja.png'
  },
  {
    id: 74,
    nome: 'Suco de Morango',
    descricao: 'Suco de morango com sabor frutado, levemente adocicado e refrescante.',
    preco: 12.00,
    categoria: 'sucos',
    destaque: false,
    promocao: false,
    imagem: './assets/sucos/suco-morango.png'
  },
  {
    id: 75,
    nome: 'Suco Dois Sabores',
    descricao: 'Combine dois sabores de sua preferência em um único suco. Uma mistura deliciosa e refrescante.',
    preco: 15.00,
    categoria: 'sucos',
    destaque: false,
    promocao: false,
    imagem: './assets/sucos/doissabor.png'
  },

  // SUCOS DE LATA
  {
    id: 76,
    nome: 'Suco Del Valle Pêssego',
    descricao: 'Bebida de fruta Del Valle sabor pêssego, com sabor suave e adocicado. Servida gelada em lata.',
    preco: 6.00,
    categoria: 'sucos',
    destaque: false,
    promocao: false,
    imagem: './assets/sucos/del-valle-pessego.png'
  },
  {
    id: 77,
    nome: 'Suco Del Valle Uva',
    descricao: 'Bebida de fruta Del Valle sabor uva, com sabor marcante e adocicado. Servida gelada em lata.',
    preco: 6.00,
    categoria: 'sucos',
    destaque: false,
    promocao: false,
    imagem: './assets/sucos/del-valle-uva.png'
  },

  //Baladeiro
  {
    id: 78,
    nome: 'Bubbaloo',
    descricao: 'Goma de mascar Bubbaloo com recheio líquido.',
    preco: 1.00,
    categoria: 'baladeiros',
    destaque: false,
    promocao: false,
    imagem: './assets/baladeiro/bubbaloo.png'
  },
  {
    id: 79,
    nome: 'FINI',
    descricao: 'Balas Fini para adoçar o seu dia.',
    preco: 10.00,
    categoria: 'baladeiros',
    destaque: false,
    promocao: false,
    imagem: './assets/baladeiro/fini.png'
  },
  {
    id: 80,
    nome: 'HALLS',
    descricao: 'Balas Halls para saborear a qualquer momento.',
    preco: 4.00,
    categoria: 'baladeiros',
    destaque: false,
    promocao: false,
    imagem: './assets/baladeiro/halls.png'
  },
  {
    id: 82,
    nome: 'Sonho de Valsa',
    descricao: 'Bombom com wafer crocante e recheio cremoso.',
    preco: 3.00,
    categoria: 'baladeiros',
    destaque: false,
    promocao: false,
    imagem: './assets/baladeiro/sonho-de-valsa.png'
  },
  {
    id: 83,
    nome: 'Trident',
    descricao: 'Goma de mascar Trident para saborear a qualquer momento.',
    preco: 5.00,
    categoria: 'baladeiros',
    destaque: false,
    promocao: false,
    imagem: './assets/baladeiro/trident.png'
  },
  {
    id: 84,
    nome: 'Snickers',
    descricao: 'Barra de chocolate com amendoim e caramelo.',
    preco: 7.00,
    categoria: 'baladeiros',
    destaque: false,
    promocao: false,
    imagem: './assets/baladeiro/snickers.png'
  },
  {
    id: 85,
    nome: 'Kinder Joy',
    descricao: 'Doce cremoso com duas bolinhas crocantes cobertas de cacau.',
    preco: 12.00,
    categoria: 'baladeiros',
    destaque: false,
    promocao: false,
    imagem: './assets/baladeiro/kinder-joy.png'
  },

  //Sobremesa
  {
    id: 86,
    nome: 'Creme de maracujá',
    descricao: 'Sobremesa cremosa de maracujá, com sabor tropical.',
    preco: 18.00,
    categoria: 'sobremesas',
    destaque: false,
    promocao: false,
    imagem: './assets/baladeiro/creme-maracuja.png'
  },
  {
    id: 87,
    nome: 'Creme de morango',
    descricao: 'Sobremesa cremosa de morango, com sabor suave e frutado.',
    preco: 18.00,
    categoria: 'sobremesas',
    destaque: false,
    promocao: false,
    imagem: './assets/baladeiro/creme-morango.png'
  },

];
