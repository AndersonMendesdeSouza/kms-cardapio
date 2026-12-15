// false mostra apenas o primeiro banner habilitado; true ativa o carrossel.
const carrosselAtivo = true;

// A ordem da lista define a ordem dos banners.
// Use exibir: false para ocultar um banner.
const banners = [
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
  imagem: 'assets/banners/jantinha.png',
  imagemDesktop: 'assets/banners/jantinhaweb.png',
  alt: 'Jantinha completa com espetinho e acompanhamentos.',
  chamada: '🔥 SABOR DE VERDADE',
  titulo: 'Jantinha completa',
  destaque: '',
  descricao: 'Espetinho na brasa, acompanhamentos deliciosos e aquele sabor irresistível.',
  exibirContagem: false,
},
];
