// false mostra apenas o primeiro banner habilitado; true ativa o carrossel.
const carrosselAtivo = true;

// A ordem da lista define a ordem dos banners.
// Use exibir: false para ocultar um banner.
const banners = [
  // {
  //   exibir: true,
  //   imagem: 'assets/banners/promo.png',
  //   imagemDesktop: 'assets/banners/promoweb.png',
  //   alt: 'Hoje é dia de chopp duplo. Mais sabor, mais momentos.',
  //   // Deixe os textos vazios para exibir somente a imagem.
  //   chamada: '',
  //   titulo: '',
  //   destaque: '',
  //   descricao: '',
  //   exibirContagem: false,
  // },
  {
    exibir: true,
    imagem: 'assets/banners/kms-cerveja.png',
    alt: 'Caneca de cerveja gelada no balcão do bar, com iluminação dourada ao fundo.',
    chamada: 'KM’S · ROCK BEER’S CLASSIC BAR',
    titulo: 'Cerveja sempre',
    destaque: 'Gelada',
    descricao: 'Aqui no KM’S. Rock, cerveja e bons momentos!',
    exibirContagem: false,
  },
  {
    exibir: true,
    imagem: 'assets/banners/picanha.png',
    imagemDesktop: 'assets/banners/picanhaweb.png',
    alt: 'Picanha na chapa, suculenta e preparada na hora.',
    chamada: '🔥 O SABOR QUE CONQUISTA',
    titulo: 'Picanha na Chapa',
    destaque: '',
    descricao: 'Suculenta, macia e servida na chapa quentinha.',
    exibirContagem: false,
  },
  {
    exibir: true,
    imagem: 'assets/banners/bebidas.png',
    imagemDesktop: 'assets/banners/bebidasweb.png',
    alt: 'Bebidas geladas, cervejas, drinks e refrigerantes do KM’S.',
    chamada: '🍻 REFRESQUE SEUS MOMENTOS',
    titulo: 'Bebidas Geladas',
    destaque: '',
    descricao: 'Cervejas, drinks e muito mais para deixar seu momento ainda melhor.',
    exibirContagem: false,
  },
];
