/* =========================================================
   CONTEÚDO DO SITE
   Somente informações do site original (hotelcampestredealdeia.com.br).
   Para trocar um texto, telefone ou foto, edite aqui e salve.
   Fotos: assets/img/NOME.jpg (versão grande) e NOME-sm.jpg (versão leve).
   ========================================================= */
const CONTENT = {
  hotel: {
    name: "Hotel Campestre de Aldeia",
    place: "Aldeia · Camaragibe · Pernambuco",
    phone: "(81) 99974-2429",
    whatsapp: "5581999742429",
    email: "hotel@hotelcampestredealdeia.com.br",
    address: "Rua José Severino de Barros, 465 — Km 13, Aldeia dos Camarás, Camaragibe — PE, 54783-270",
    mapsQuery: "Hotel Campestre de Aldeia, Camaragibe PE",
    instagram: "https://www.instagram.com/hotelcampestredealdeia/",
    facebook: "https://www.facebook.com/hotelcampestredealdeia",
    checkin: "14h",
    checkout: "12h"
  },

  hero: {
    /* vídeo da capa: versão larga (computador) e vertical (celular) */
    video: "assets/video/hotel.mp4",
    videoMobile: "assets/video/hotel-mobile.mp4",
    poster: "assets/img/video-poster.jpg",
    posterMobile: "assets/img/video-poster-mobile.jpg",
    title: "Hotel Campestre de Aldeia",
    text: "Em uma ampla área cercada pela Mata Atlântica, a 150 metros de altitude."
  },

  intro: {
    label: "O Hotel",
    title: "Clima ameno, natureza e conforto a 25 km do Recife",
    text: [
      "Localizado no Km 13 da Estrada de Aldeia (PE-27), em uma ampla área cercada pela Mata Atlântica, a 150 metros de altitude, com clima ameno e temperatura variando entre 18 e 27 graus.",
      "Todos os apartamentos e chalés são climatizados e contam com TV, frigobar, banheiro privativo e varanda. Para sua comodidade, há Wi-Fi disponível gratuitamente nas áreas comuns."
    ],
    image: "bloco-apartamentos",
    facts: [
      { value: "18–27 °C", label: "Temperatura" },
      { value: "150 m", label: "Altitude" },
      { value: "25 km", label: "Centro do Recife" },
      { value: "30 km", label: "Aeroporto dos Guararapes" },
      { value: "12 km", label: "Arena Pernambuco" }
    ]
  },

  rooms: {
    label: "Acomodações",
    title: "34 apartamentos e 6 chalés",
    text: "Os apartamentos ficam em dois blocos, com suítes no térreo e no 1º andar. São mobiliados com camas de solteiro e alguns com camas de casal. Não há diferença de preço nas diárias dos chalés e dos apartamentos.",
    amenities: ["Varanda", "Banheiro privativo", "Ar-condicionado", "Frigobar", "Televisão"],
    /* maxGuests: limite de hóspedes por quarto no formulário (vazio = sem limite definido) */
    types: [
      { id: "duplo", name: "Apartamento Duplo", maxGuests: 2, photos: [{ img: "apto-duplo", caption: "Apartamento Duplo" }, { img: "bloco-apartamentos", caption: "Bloco de apartamentos" }] },
      { id: "triplo", name: "Apartamento Triplo", maxGuests: 3, photos: [{ img: "apto-triplo", caption: "Apartamento Triplo" }, { img: "bloco-apartamentos", caption: "Bloco de apartamentos" }] },
      { id: "chale", name: "Chalé", photos: [{ img: "chale", caption: "Chalé" }] },
      { id: "chale-extra", name: "Chalé com cama extra", photos: [{ img: "chale-cama-extra", caption: "Chalé com cama extra" }] }
    ],
    policies: [
      { title: "Check-in e check-out", text: "As diárias se iniciam às 14h e vão até as 12h do dia seguinte." },
      { title: "Café da manhã", text: "Incluso em todas as diárias." },
      { title: "Diária completa", text: "Com as três refeições, servidas no sistema self-service no horário estabelecido pelo hotel." },
      { title: "Pagamento", text: "Aceitamos cartões nas modalidades débito e crédito." },
      { title: "Comodidades", text: "Wi-Fi gratuito nas áreas comuns e estacionamento." }
    ]
  },

  leisure: {
    label: "Lazer",
    title: "Destaques",
    text: "O hotel dispõe de salão de jogos, campo de futebol, vôlei de praia, parque infantil com tirolesa, piscinas para adultos e crianças, bicicletas, passeio de charrete, redário, trilhas para caminhadas, bar e restaurante. Oferecemos também estacionamento, capela e salas de reuniões para o seu evento.",
    items: [
      { icon: "pool", name: "Piscinas adulto e infantil" },
      { icon: "carriage", name: "Passeio de charrete" },
      { icon: "bike", name: "Bicicletas" },
      { icon: "volley", name: "Vôlei de praia" },
      { icon: "soccer", name: "Campo de futebol" },
      { icon: "games", name: "Salão de jogos" },
      { icon: "paw", name: "Parque Cãopestre" },
      { icon: "swing", name: "Parque infantil com tirolesa" },
      { icon: "trail", name: "Trilhas para caminhada" },
      { icon: "chapel", name: "Capela ecumênica" },
      { icon: "bar", name: "Bar e restaurante" },
      { icon: "rings", name: "Espaço para noivas" },
      { icon: "hammock", name: "Redário" },
      { icon: "parking", name: "Estacionamento" }
    ],
    gallery: [
      { img: "hotel-piscina", caption: "Piscinas" },
      { img: "casa-amarela", caption: "Casa Amarela" },
      { img: "capela", caption: "Capela ecumênica" },
      { img: "capela-2", caption: "Capela ecumênica" }
    ]
  },

  dining: {
    label: "Gastronomia",
    title: "Café da manhã",
    text: "Você pode desfrutar diariamente de um café da manhã, que inclui uma variedade de frutas da época, pães e frios, assim como de especialidades regionais.",
    extra: [
      { title: "Bar e restaurante", text: "O hotel conta com bar e restaurante." },
      { title: "Diária completa", text: "Três refeições em sistema self-service, no horário estabelecido pelo hotel." }
    ],
    images: [{ img: "restaurante", caption: "Restaurante" }, { img: "bar", caption: "Bar" }]
  },

  events: {
    label: "Eventos",
    title: "Salões de reunião",
    text: "Três salões de reunião interligados por amplo terraço, onde são servidos lanches e coffee breaks. Designados com nomes de frutas regionais, todos são climatizados e podem ser utilizados na forma de auditório ou com mesas e cadeiras em diversas configurações.",
    weddings: "Para casamentos e celebrações, o hotel conta também com capela ecumênica e espaço para noivas.",
    halls: [
      { name: "Salão Acerola", size: "8,00 × 10,00 m" },
      { name: "Salão Pitanga", size: "6,40 × 10,00 m" },
      { name: "Salão Araçá", size: "16,00 × 10,00 m" }
    ],
    gallery: [
      { img: "terraco-saloes", caption: "Terraços dos salões" },
      { img: "salao-pitanga", caption: "Salão Pitanga" },
      { img: "salao-araca", caption: "Salão Araçá" }
    ]
  },

  location: {
    label: "Localização",
    title: "Aldeia, Camaragibe",
    text: [
      "Aldeia é uma área da Região Metropolitana do Recife que faz parte de sete municípios: Camaragibe, São Lourenço da Mata, Paudalho, Araçoiaba, Abreu e Lima, Paulista e Recife. É uma região privilegiada por numerosas nascentes de água mineral, vegetação abundante e áreas remanescentes de Mata Atlântica, que, junto com a altitude, lhe conferem um clima agradável, com temperatura variando entre 18 °C e 27 °C.",
      "O hotel está localizado no município de Camaragibe, com acesso pela PE-27, Estrada de Aldeia, que se interliga à PE-05, com acesso a Recife e São Lourenço da Mata. A localização é estratégica, praticamente equidistante do Aeroporto Internacional do Recife (Guararapes – Gilberto Freyre), de Boa Viagem, de Olinda e do Marco Zero."
    ],
    distances: [
      { value: "25 km", label: "Centro do Recife" },
      { value: "30 km", label: "Aeroporto dos Guararapes" },
      { value: "12 km", label: "Arena Pernambuco" },
      { value: "13 km", label: "BR-101, pela Estrada da Mumbeca" }
    ]
  }
};
