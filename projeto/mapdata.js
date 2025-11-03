var simplemaps_countrymap_mapdata={
  main_settings: {
   //General settings
    width: "responsive", //'700' or 'responsive'
    border_color: "#ffffff",
    
    //State defaults
    state_description: "State description",
    state_color: "#88A4BC",
    state_hover_color: "#3B729F",
    state_url: "",
    border_size: 1.5,
    all_states_inactive: "no",
    all_states_zoomable: "yes",
    
    //Location defaults
    location_description: "Location description",
    location_url: "",
    location_color: "#ffd270",
    location_opacity: 0.8,
    location_hover_opacity: 1,
    location_size: 25,
    location_type: "square",
    location_image_source: "frog.png",
    location_border_color: "#FFFFFF",
    location_border: 2,
    location_hover_border: 2.5,
    all_locations_inactive: "no",
    all_locations_hidden: "no",
    
    //Label defaults
    label_color: "black",
    label_hover_color: "#ffffff",
    label_size: 16,
    label_font: "Arial",
    label_display: "auto",
    label_scale: "yes",
    hide_labels: "no",
    hide_eastern_labels: "no",
   
    //Zoom settings
    zoom: "yes",
    manual_zoom: "yes",
    back_image: "no",
    initial_back: "no",
    initial_zoom: "-1",
    initial_zoom_solo: "no",
    region_opacity: 1,
    region_hover_opacity: 0.6,
    zoom_out_incrementally: "yes",
    zoom_percentage: 0.99,
    zoom_time: 0.5,
    
    //Popup settings
    popup_color: "#fdfff5",
    popup_opacity: 1,
    popup_shadow: 1,
    popup_corners: 5,
    popup_font: "14px/1.3 Verdana, Arial, Helvetica, sans-serif",
    popup_nocss: "no",
    
    //Advanced settings
    div: "map",
    auto_load: "yes",
    url_new_tab: "no",
    images_directory: "map_images/",
    fade_time: 0.1,
    link_text: "View Website",
    popups: "detect",
    state_image_url: "",
    state_image_position: "",
    location_image_url: ""
  },
  state_specific: {
    BRAC: {
      name: "Acre",
      color: "#f7f5c1",
      description: " <img src='map_images/acre.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> <br> Localizado no extremo oeste do Brasil, o Acre faz fronteira com o Peru e a Bolívia e é coberto em grande parte pela Floresta Amazônica. Sua economia se baseia na extração de borracha, castanha e madeira, além da pecuária e agricultura. A capital, Rio Branco, é o principal centro político e econômico. O estado tem grande importância histórica por abrigar a luta de Chico Mendes, símbolo internacional da defesa da floresta e dos povos amazônicos.",
      hover_color: "#ffd270"
    },
    BRAL: {
      name: "Alagoas",
      color: "#f7f5c1",
      description: "<img src='map_images/alagoas.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> Pequeno em território, mas grande em belezas naturais, Alagoas tem uma das orlas mais bonitas do Brasil. A capital, Maceió, atrai turistas com suas praias de águas claras e coqueirais. A economia é baseada no turismo, cana-de-açúcar, pesca e indústria alimentícia. Culturalmente, se destaca pelo folclore e pela influência africana e indígena.",
      hover_color: "#ffd270"
    },
    BRAM: {
      name: "Amazonas",
      color: "#f7f5c1",
      description: "<img src='map_images/amazonia.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> O maior estado brasileiro em área territorial, o Amazonas abriga uma das maiores biodiversidades do planeta. Sua capital, Manaus, é um importante polo industrial e tecnológico, graças à Zona Franca de Manaus. A economia também depende do extrativismo, da pesca e do turismo ecológico. O Encontro das Águas entre os rios Negro e Solimões é um dos principais cartões-postais.",
      hover_color: "#ffd270"
    },
    BRAP: {
      name: "Amapá",
      color: "#f7f5c1",
      description: "<img src='map_images/amapa.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> Localizado no extremo norte, o Amapá é um dos estados mais preservados do país, com grande parte de seu território coberta por áreas de proteção ambiental. Sua capital, Macapá, é a única do Brasil cortada pela Linha do Equador. A economia gira em torno da administração pública, mineração, energia e comércio. O estado abriga o Parque Nacional Montanhas do Tumucumaque, o maior parque de floresta tropical do mundo.",
      hover_color: "#ffd270"
    },
    BRBA: {
      name: "Bahia",
      color: "#f7f5c1",
      description: "<img src='map_images/bahia.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> Berço de grande parte da cultura brasileira, a Bahia foi o ponto de chegada dos portugueses em 1500. Sua capital, Salvador, foi a primeira capital do Brasil e conserva arquitetura colonial e uma forte identidade afro-brasileira. A economia é diversificada, com turismo, petroquímica e agricultura. Ritmos como axé e samba-reggae e festas como o Carnaval de Salvador são símbolos do estado.",
      hover_color: "#ffd270"
    },
    BRCE: {
      name: "Ceará",
      color: "#f7f5c1",
      description: "<img src='map_images/ceara.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> Localizado no semiárido nordestino, o Ceará tem forte potencial turístico, com praias famosas como Jericoacoara e Canoa Quebrada. A capital, Fortaleza, é um grande centro urbano e industrial. A economia combina turismo, indústria têxtil, energia eólica e agronegócio. O estado é também um dos maiores polos de humor e cultura popular do Brasil.",
      hover_color: "#ffd270"
    },
    BRDF: {
      name: "Distrito Federal",
      color: "#f7f5c1",
      description: "<img src='map_images/df.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> Sede do governo federal, o Distrito Federal abriga Brasília, cidade planejada por Lúcio Costa e Oscar Niemeyer e considerada Patrimônio Mundial pela UNESCO. É um centro político, administrativo e cultural do país. A economia gira em torno de serviços públicos, tecnologia e comércio.",
      hover_color: "#ffd270"
    },
    BRES: {
      name: "Espírito Santo",
      color: "#f7f5c1",
      description: "<img src='map_images/espirito santo.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> Com capital em Vitória, o estado combina praias, montanhas e cultura capixaba. A economia é diversificada, com destaque para o porto de Tubarão, mineração e produção de café. Cidades como Guarapari e Domingos Martins são polos turísticos.",
      hover_color: "#ffd270"
    },
    BRGO: {
      name: "Goiás",
      color: "#f7f5c1",
      description: "<img src='map_images/goias.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> No coração do Brasil, Goiás combina natureza, agropecuária e urbanização crescente. A capital, Goiânia, é moderna e bem planejada. A economia é forte no agronegócio (soja, milho, gado), mineração e indústria farmacêutica. O estado também se destaca pelo turismo em Caldas Novas e Chapada dos Veadeiros.",
      hover_color: "#ffd270"
    },
    BRMA: {
      name: "Maranhão",
      color: "#f7f5c1",
      description: "<img src='map_images/maranhao.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> Estado de transição entre o Norte e o Nordeste, o Maranhão tem paisagens que vão de florestas a dunas. A capital, São Luís, é patrimônio mundial da UNESCO pelo seu centro histórico colonial. A economia se baseia em agricultura, portos e mineração. O Parque Nacional dos Lençóis Maranhenses é um dos destinos naturais mais impressionantes do país.",
      hover_color: "#ffd270"
    },
    BRMG: {
      name: "Minas Gerais",
      color: "#f7f5c1",
      description: "<img src='map_images/minas gerais.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> Conhecido pela hospitalidade, culinária e cidades históricas, Minas é o segundo estado mais populoso do país. Belo Horizonte é sua capital e centro econômico. A mineração, agricultura e indústria são pilares da economia. Ouro Preto e Tiradentes preservam a história do Brasil colonial.",
      hover_color: "#ffd270"
    },
    BRMS: {
      name: "Mato Grosso do Sul",
      color: "#f7f5c1",
      description: "<img src='map_images/mato grosso do sul.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> Conhecido por suas belezas naturais, especialmente o Pantanal e Bonito, é um dos principais destinos de ecoturismo do Brasil. A capital, Campo Grande, tem forte influência sulista. A economia é baseada na pecuária, agricultura e turismo sustentável.",
      hover_color: "#ffd270"
    },
    BRMT: {
      name: "Mato Grosso",
      color: "#f7f5c1",
      description: "<img src='map_images/mato grosso.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> Um dos maiores produtores agrícolas do país, o estado é destaque em soja, milho e pecuária. Cuiabá, sua capital, é considerada o “portal” do Pantanal, uma das maiores planícies alagadas do mundo. O estado ainda abriga partes da Amazônia e do Cerrado, sendo um mosaico de biomas.",
      hover_color: "#ffd270"
    },
    BRPA: {
      name: "Pará",
      color: "#f7f5c1",
      description: "<img src='map_images/para.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> Com capital em Belém, o Pará é o estado mais populoso da região Norte e um dos mais ricos em recursos naturais. A economia é baseada na mineração (ferro e bauxita), pecuária, agricultura e exportação de produtos amazônicos, como o açaí. Culturalmente, o estado é conhecido pelo Círio de Nazaré, uma das maiores festas religiosas do mundo, e pela culinária típica, com pratos como tacacá e maniçoba.",
      hover_color: "#ffd270"
    },
    BRPB: {
      name: "Paraíba",
      color: "#f7f5c1",
      description: "<img src='map_images/paraiba.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> Com capital em João Pessoa, conhecida por ser uma das cidades mais arborizadas e ensolaradas do Brasil, a Paraíba tem economia voltada para serviços, turismo e agricultura. Culturalmente, se destaca pelas festas juninas de Campina Grande e pela produção de artesanato e música regional.",
      hover_color: "#ffd270"
    },
    BRPE: {
      name: "Pernambuco",
      color: "#f7f5c1",
      description: "<img src='map_images/pernambuco.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> Um dos estados mais ricos culturalmente, Pernambuco tem em Recife e Olinda centros históricos e culturais de destaque. O estado é berço do frevo e do maracatu, e realiza um dos carnavais mais animados do país. A economia é diversificada, com portos, indústria, turismo e tecnologia. O Porto Digital, em Recife, é um dos maiores polos de inovação do Brasil.",
      hover_color: "#ffd270"
    },
    BRPI: {
      name: "Piauí",
      color: "#f7f5c1",
      description: "<img src='map_images/piaui.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> O Piauí tem uma cultura singular e grandes riquezas arqueológicas. Sua capital, Teresina, é a única do Nordeste que não fica no litoral. O Parque Nacional da Serra da Capivara abriga as pinturas rupestres mais antigas das Américas. A economia é voltada à agropecuária e à produção de energia renovável.",
      hover_color: "#ffd270"
    },
    BRPR: {
      name: "Paraná",
      color: "#f7f5c1",
      description: "<img src='map_images/parana.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> Estado de economia forte e equilibrada, com destaque para a agroindústria, tecnologia e turismo. Curitiba é referência em urbanismo e sustentabilidade. As Cataratas do Iguaçu, em Foz do Iguaçu, são uma das Sete Maravilhas Naturais do Mundo.",
      hover_color: "#ffd270"
    },
    BRRJ: {
      name: "Rio de Janeiro",
      color: "#f7f5c1",
      description: "<img src='map_images/rio de janeiro.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> Um dos estados mais conhecidos do mundo, com paisagens icônicas como o Cristo Redentor e o Pão de Açúcar. A capital, Rio de Janeiro, é centro cultural e turístico global. A economia é impulsionada pelo petróleo, turismo e serviços.",
      hover_color: "#ffd270"
    },
    BRRN: {
      name: "Rio Grande do Norte",
      color: "#f7f5c1",
      description: "<img src='map_images/rio grande do norte.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> Conhecido pelas dunas, falésias e praias paradisíacas, o estado tem forte vocação turística. A capital, Natal, é famosa pelo Forte dos Reis Magos e pelas dunas de Genipabu. O estado também se destaca na produção de sal marinho e energia eólica.",
      hover_color: "#ffd270"
    },
    BRRO: {
      name: "Rondônia",
      color: "#f7f5c1",
      description: "<img src='map_images/rondonia.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> Formado por migrantes de várias regiões, Rondônia cresceu rapidamente a partir da década de 1970. Sua capital, Porto Velho, é banhada pelo rio Madeira e tem importância logística. A economia é fortemente ligada à agropecuária, com destaque para a criação de gado e produção de grãos. Apesar do desenvolvimento, enfrenta desafios relacionados ao desmatamento e à conservação ambiental.",
      hover_color: "#ffd270"
    },
    BRRR: {
      name: "Roraima",
      color: "#f7f5c1",
      description: "<img src='map_images/roraima.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> O estado mais setentrional do Brasil, Roraima tem a capital Boa Vista, planejada e moderna. Grande parte de seu território é formada por savanas e áreas indígenas. A economia depende do funcionalismo público, comércio e agricultura. Um de seus principais símbolos naturais é o Monte Roraima, uma das formações geológicas mais antigas do planeta.",
      hover_color: "#ffd270"
    },
    BRRS: {
      name: "Rio Grande do Sul",
      color: "#f7f5c1",
      description: "<img src='map_images/rio grande do sul.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> Marcado por forte tradição gaúcha, o estado tem cultura própria, com chimarrão, churrasco e danças típicas. Porto Alegre é o centro urbano principal. A economia é baseada na agropecuária, indústria e vitivinicultura na Serra Gaúcha.",
      hover_color: "#ffd270"
    },
    BRSC: {
      name: "Santa Catarina",
      color: "#f7f5c1",
      description: "<img src='map_images/santa catarina.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> Com belas praias e forte colonização europeia, o estado combina qualidade de vida e indústria moderna. Florianópolis é a capital e destino turístico importante. A economia se destaca pela indústria têxtil, tecnologia e turismo.",
      hover_color: "#ffd270"
    },
    BRSE: {
      name: "Sergipe",
      color: "#f7f5c1",
      description: "<img src='map_images/sergipe.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> Menor estado do Brasil, Sergipe tem uma capital charmosa, Aracaju, conhecida pela qualidade de vida e orla bem estruturada. A economia se baseia no petróleo, turismo e serviços. Culturalmente, se destaca pelas festas de São João e pelo artesanato típico.",
      hover_color: "#ffd270"
    },
    BRSP: {
      name: "São Paulo",
      color: "#f7f5c1",
      description: "<img src='map_images/sao paulo.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> Maior e mais rico estado do Brasil, São Paulo é o motor econômico da América do Sul. Sua capital homônima é um dos principais centros financeiros do mundo. O estado é líder em indústria, tecnologia, agricultura e cultura. A diversidade é uma marca de sua população e gastronomia.",
      hover_color: "#ffd270"
    },
    BRTO: {
      name: "Tocantins",
      color: "#f7f5c1",
      description: "<img src='map_images/tocantis.jpg' style='float:left;width:190px;height:180px;margin-right:10px;'> Criado em 1988, Tocantins é o mais novo estado brasileiro e tem a capital Palmas, uma cidade planejada. Localizado no coração do país, combina áreas do cerrado e da Amazônia. A economia é baseada na agropecuária, geração de energia e turismo ecológico, com destaque para o Jalapão, conhecido por suas dunas, rios cristalinos e fervedouros.",
      hover_color: "#ffd270"
    }
  },
  locations: {
    "0": {
      name: "Brasília",
      lat: "-15.783333",
      lng: "-47.916667"
    }
  },
  labels: {
    BRAC: {
      name: "Acre",
      parent_id: "BRAC"
    },
    BRAL: {
      name: "Alagoas",
      parent_id: "BRAL"
    },
    BRAM: {
      name: "Amazonas",
      parent_id: "BRAM"
    },
    BRAP: {
      name: "Amapá",
      parent_id: "BRAP"
    },
    BRBA: {
      name: "Bahia",
      parent_id: "BRBA"
    },
    BRCE: {
      name: "Ceará",
      parent_id: "BRCE"
    },
    BRDF: {
      name: "Distrito Federal",
      parent_id: "BRDF"
    },
    BRES: {
      name: "Espírito Santo",
      parent_id: "BRES"
    },
    BRGO: {
      name: "Goiás",
      parent_id: "BRGO"
    },
    BRMA: {
      name: "Maranhão",
      parent_id: "BRMA"
    },
    BRMG: {
      name: "Minas Gerais",
      parent_id: "BRMG"
    },
    BRMS: {
      name: "Mato Grosso do Sul",
      parent_id: "BRMS"
    },
    BRMT: {
      name: "Mato Grosso",
      parent_id: "BRMT"
    },
    BRPA: {
      name: "Pará",
      parent_id: "BRPA"
    },
    BRPB: {
      name: "Paraíba",
      parent_id: "BRPB"
    },
    BRPE: {
      name: "Pernambuco",
      parent_id: "BRPE"
    },
    BRPI: {
      name: "Piauí",
      parent_id: "BRPI"
    },
    BRPR: {
      name: "Paraná",
      parent_id: "BRPR"
    },
    BRRJ: {
      name: "Rio de Janeiro",
      parent_id: "BRRJ"
    },
    BRRN: {
      name: "Rio Grande do Norte",
      parent_id: "BRRN"
    },
    BRRO: {
      name: "Rondônia",
      parent_id: "BRRO"
    },
    BRRR: {
      name: "Roraima",
      parent_id: "BRRR"
    },
    BRRS: {
      name: "Rio Grande do Sul",
      parent_id: "BRRS"
    },
    BRSC: {
      name: "Santa Catarina",
      parent_id: "BRSC"
    },
    BRSE: {
      name: "Sergipe",
      parent_id: "BRSE"
    },
    BRSP: {
      name: "São Paulo",
      parent_id: "BRSP"
    },
    BRTO: {
      name: "Tocantins",
      parent_id: "BRTO"
    }
  },
  legend: {
    entries: []
  },
  regions: {
    "0": {
      states: [
        "BRAM",
        "BRAP",
        "BRRO",
        "BRRR",
        "BRAC",
        "BRTO",
        "BRPA"
      ],
      name: "NORTE",
      description: "É a maior região do Brasil em extensão territorial, abrigando a maior parte da Floresta Amazônica, o maior bioma tropical do mundo. Possui clima equatorial úmido, com temperaturas elevadas e chuvas intensas. A economia baseia-se na extração de recursos naturais, mineração, agropecuária e zona franca de Manaus. É pouco povoada, com grande diversidade cultural e ambiental."
    },
    "1": {
      states: [
        "BRGO",
        "BRMT",
        "BRMS",
        "BRDF"
      ],
      name: "CENTRO-OESTE",
      description: "Região de planaltos e cerrado, é o coração geográfico do país e abriga o Distrito Federal, onde está Brasília, a capital nacional. Possui clima tropical, com estação seca bem definida. A economia se baseia no agronegócio, especialmente na produção de grãos e gado, além do ecoturismo, com destaque para o Pantanal e a Chapada dos Veadeiros."
    },
    "2": {
      states: [
        "BRMG",
        "BRRJ",
        "BRSP",
        "BRES"
      ],
      name: "SUDESTE",
      description: "É a região mais povoada e desenvolvida economicamente do Brasil. Abriga grandes centros urbanos, como São Paulo, Rio de Janeiro e Belo Horizonte. O clima é variado, predominando o tropical e subtropical. Sua economia é diversificada, com forte presença da indústria, comércio, serviços e tecnologia. Também concentra boa parte das universidades e centros culturais do país."
    },
    "3": {
      states: [
        "BRBA",
        "BRCE",
        "BRPI",
        "BRMA",
        "BRRN",
        "BRAL",
        "BRPB",
        "BRPE",
        "BRSE"
      ],
      name: "NORDESTE",
      description: "Marcada pela diversidade cultural e paisagens contrastantes, que vão das praias paradisíacas ao semiárido do sertão. O clima varia entre litorâneo úmido e semiárido no interior. A economia é sustentada pelo turismo, agropecuária, indústria têxtil e produção de energia eólica e solar. É uma região de forte identidade cultural, com tradições, culinária e música marcantes."
    },
    "4": {
      states: [
        "BRPR",
        "BRRS",
        "BRSC"
      ],
      name: "SUL",
      description: "A menor em extensão, mas uma das mais desenvolvidas. Tem clima subtropical, com estações bem definidas e até ocorrência de neve em áreas serranas. A colonização europeia deixou forte influência na arquitetura, culinária e tradições. A economia baseia-se na agroindústria, tecnologia, metalurgia e turismo. Destacam-se as cidades planejadas e o alto índice de qualidade de vida."
    }
  }
};