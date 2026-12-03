
/*
  ALÉM DAS FRONTEIRAS
  ALÉM SEARCH 2.0
  Pesquisa inteligente de destinos turísticos
*/

(() => {
  "use strict";

  const destinos = [
    {
      nome: "Rio de Janeiro",
      pagina: "rio-de-janeiro.html",
      grupos: {
        "Estado e apelidos": `
          rio de janeiro|rj|rio|cidade maravilhosa|
          capital fluminense|estado do rio de janeiro|
          carioca|cariocas|fluminense|terras cariocas
        `,
        "Cidades e regiões": `
          niteroi|sao goncalo|duque de caxias|
          nova iguacu|nilopolis|mesquita|belford roxo|
          sao joao de meriti|queimados|japeri|
          petropolis|teresopolis|nova friburgo|
          cachoeiras de macacu|guapimirim|mage|
          itaborai|marica|saquarema|araruama|
          cabo frio|arraial do cabo|armacao dos buzios|
          buzios|rio das ostras|macae|
          campos dos goytacazes|sao joao da barra|
          sao pedro da aldeia|iguaba grande|
          angra dos reis|paraty|mangaratiba|
          itaguai|seropedica|ilha grande|abraao|
          volta redonda|barra mansa|resende|
          itatiaia|penedo|porto real|quatis|
          valenca|vassouras|tres rios|
          paraiba do sul|paty do alferes|
          miguel pereira|conservatoria|pirai|
          regiao dos lagos|costa verde|
          regiao serrana|baixada fluminense|
          vale do cafe|norte fluminense
        `,
        "Bairros e localidades": `
          copacabana|ipanema|leblon|leme|
          botafogo|flamengo|catete|gloria|
          laranjeiras|cosme velho|urca|
          lapa|santa teresa|centro do rio|
          cinelandia|saude|gamboa|santo cristo|
          tijuca|alto da boa vista|grajau|
          vila isabel|maracana|andarai|
          meier|engenho de dentro|madureira|
          oswaldo cruz|cascadura|penha|
          ilha do governador|jardim guanabara|
          barra da tijuca|recreio dos bandeirantes|
          recreio|jacarepagua|taquara|
          freguesia|pechincha|anil|joa|
          sao conrado|vidigal|rocinha|
          jardim botanico|gavea|lagoa|
          humaita|praia de botafogo
        `,
        "Praias e natureza": `
          praia de copacabana|praia de ipanema|
          praia do leblon|praia do leme|
          praia da barra|praia do recreio|
          prainha|grumari|praia da joatinga|
          praia vermelha|praia de sao conrado|
          praia do arpoador|pedra do arpoador|
          praia de itauna|praia do forno|
          praia do farol|prainhas do pontal|
          praia grande arraial|praia dos anjos|
          praia de geriba|praia da ferradura|
          praia de joao fernandes|praia da tartaruga|
          praia da ferradurinha|praia de itacoatiara|
          praia de camboinhas|praia de piratininga|
          praia do sono|trindade paraty|
          praia do aventureiro|lopes mendes|
          praia de abraaozinho|praia de conceicao|
          lagoa rodrigo de freitas|floresta da tijuca|
          parque nacional da tijuca|
          parque nacional da serra dos orgaos|
          parque nacional do itatiaia|
          pico das agulhas negras|pedra do sino|
          pedra da gavea|pedra bonita|
          morro dois irmaos|cachoeira do escorrega|
          poco das esmeraldas|cachoeira do toboga
        `,
        "Atrações e cultura": `
          cristo redentor|corcovado|pao de acucar|
          bondinho do pao de acucar|maracana|
          estadio do maracana|escadaria selaron|
          arcos da lapa|aqua rio|aquario do rio|
          museu do amanha|museu de arte do rio|
          museu nacional de belas artes|
          teatro municipal do rio|real gabinete portugues|
          biblioteca nacional|parque lage|
          jardim botanico do rio|vista chinesa|
          quinta da boa vista|bio parque do rio|
          sambodromo|marques de sapucai|
          feira de sao cristovao|pedra do sal|
          boulevard olimpico|roda gigante do rio|
          yup star rio|forte de copacabana|
          forte do leme|museu historico nacional|
          palacio do catete|ilha fiscal|
          confeitaria colombo|mosteiro de sao bento|
          museu de arte contemporanea niteroi|
          mac niteroi|caminho niemeyer|
          palacio de cristal petropolis|
          museu imperial|casa de santos dumont|
          rua teresa|centro historico de paraty|
          passeio de escuna|mergulho em arraial|
          carnaval carioca|desfile das escolas de samba|
          reveillon de copacabana
        `
      }
    },

    {
      nome: "São Paulo",
      pagina: "sao-paulo.html",
      grupos: {
        "Estado e apelidos": `
          sao paulo|sp|sampa|terra da garoa|
          capital paulista|cidade de sao paulo|
          estado de sao paulo|paulista|paulistano|
          paulistanos|metropole paulista
        `,
        "Cidades e regiões": `
          guarulhos|osasco|barueri|alphaville|
          carapicuiba|jandira|itapevi|cotia|
          santana de parnaiba|embu das artes|
          taboao da serra|itapecerica da serra|
          cajamar|franco da rocha|caieiras|
          mairipora|aruja|santa isabel|
          mogi das cruzes|suzano|poa|
          ferraz de vasconcelos|itaquaquecetuba|
          santo andre|sao bernardo do campo|
          sao caetano do sul|diadema|maua|
          ribeirao pires|rio grande da serra|
          campinas|valinhos|vinhedo|
          hortolandia|sumare|paulinia|
          americana|nova odessa|indaiatuba|
          jundiai|itupeva|itatiba|atibaia|
          braganca paulista|piracicaba|limeira|
          rio claro|araras|sao carlos|araraquara|
          ribeirao preto|sertaozinho|franca|
          batatais|barretos|olimpia|
          sao jose do rio preto|catanduva|
          votuporanga|fernandopolis|mirassol|
          sorocaba|itu|salto|boituva|
          porto feliz|tatui|votorantim|
          sao roque|ibiuna|piedade|
          santos|sao vicente|praia grande|
          guaruja|bertioga|cubatao|itanhaem|
          mongagua|peruibe|cananeia|iguape|
          ilha comprida|ubatuba|caraguatatuba|
          sao sebastiao|ilhabela|maresias|
          juquehy|camburi|boicucanga|
          campos do jordao|santo antonio do pinhal|
          sao bento do sapucai|taubate|
          sao jose dos campos|jacarei|
          guaratingueta|aparecida|lorena|
          pindamonhangaba|cacapava|
          botucatu|bauru|jau|lencois paulista|
          marilia|assis|ourinhos|presidente prudente|
          aracatuba|birigui|lins|
          holambra|socorro|serra negra|
          aguas de lindoia|amparo|brotas|
          avare|sao pedro|aguas de sao pedro|
          circuito das aguas|vale do paraiba|
          litoral norte paulista|baixada santista|
          grande sao paulo|interior paulista
        `,
        "Bairros e localidades": `
          avenida paulista|av paulista|jardins|
          jardim paulista|jardim europa|
          cerqueira cesar|bela vista|bixiga|
          consolacao|higienopolis|perdizes|
          pompeia|barra funda|agua branca|
          pinheiros|vila madalena|alto de pinheiros|
          butanta|morumbi|brooklin|moema|
          itaim bibi|vila olimpia|campo belo|
          santo amaro|interlagos|jabaquara|
          saude|vila mariana|paraiso|aclimacao|
          ipiranga|cambuci|liberdade|se|
          republica|anhangabau|luz|bom retiro|
          bras|belem|mooca|tatuape|penha|
          vila prudente|vila formosa|carrao|
          itaquera|artur alvim|sao mateus|
          sao miguel paulista|ermelino matarazzo|
          itaim paulista|santana|tucuruvi|
          mandaqui|casa verde|freguesia do o|
          limao|lapa|pirituba|jaragua|perus|
          capao redondo|campo limpo|grajau|
          cidade ademar|pedreira
        `,
        "Praias e natureza": `
          praia de maresias|praia de juquehy|
          praia de camburi|praia de boicucanga|
          praia da baleia|praia de toque toque|
          praia de pauba|praia de boraceia|
          praia de itamambuca|praia do felix|
          praia da fortaleza|praia grande ubatuba|
          praia do lazaro|praia de maranduba|
          praia de tabatinga|praia de massaguacu|
          praia de castelhanos|praia do curral|
          praia do tombo|praia da enseada|
          praia de pitangueiras|praia de pernambuco|
          praia do gonzaga|praia do boqueirao|
          praia do jose menino|praia da aparecida|
          praia da riviera|riviera de sao lourenco|
          parque ibirapuera|parque villa lobos|
          parque da agua branca|parque do carmo|
          parque estadual da cantareira|
          horto florestal|pico do jaragua|
          parque da independencia|
          parque da aclimacao|parque burle marx|
          parque do povo|parque ecologico do tiete|
          jardim botanico de sao paulo|
          pedra grande atibaia|pico do itapeva|
          pedra do bau|serra da mantiqueira|
          serra do mar|cachoeira do astor|
          cachoeira do saltao
        `,
        "Atrações e cultura": `
          masp|museu de arte de sao paulo|
          museu do ipiranga|museu paulista|
          monumento a independencia|
          mercadao|mercado municipal de sao paulo|
          teatro municipal de sao paulo|
          pinacoteca de sao paulo|
          museu da lingua portuguesa|
          museu do futebol|estadio do pacaembu|
          allianz parque|arena palmeiras|
          neo quimica arena|arena corinthians|
          morumbis|estadio do morumbi|
          autodromo de interlagos|
          grande premio de sao paulo|
          beco do batman|farol santander|
          edificio copan|edificio martinelli|
          edificio italia|terraco italia|
          mirante do vale|sampa sky|
          catedral da se|patio do colegio|
          mosteiro de sao bento sao paulo|
          estacao da luz|sala sao paulo|
          memorial da america latina|
          sesc pompeia|instituto tomie ohtake|
          instituto butantan|zoologico de sao paulo|
          aquario de sao paulo|japan house|
          casa das rosas|centro cultural banco do brasil|
          ccbb sao paulo|rua 25 de marco|
          rua augusta|rua oscar freire|
          bairro japones|templo zu lai|
          hopi hari|wet n wild|thermas dos laranjais|
          hot beach olimpia|parque maeda|
          parque da monica|bondinho de santos|
          museu do cafe santos|aquario municipal de santos|
          teleferico de campos do jordao|
          horto florestal campos do jordao|
          fabrica de chocolate campos do jordao|
          festival de inverno campos do jordao
        `
      }
    },

    {
      nome: "Bahia",
      pagina: "bahia.html",
      grupos: {
        "Estado e apelidos": `
          bahia|ba|estado da bahia|
          terra da alegria|terra do axe|
          capital baiana|baiano|baiana|
          baianos|baianas|salvador|
          soteropolitano|soteropolitana
        `,
        "Cidades e regiões": `
          salvador|lauro de freitas|camacari|
          simoes filho|dias davila|candeias|
          sao francisco do conde|mata de sao joao|
          feira de santana|alagoinhas|
          santo amaro|cachoeira bahia|sao felix|
          cruz das almas|santo antonio de jesus|
          nazare|valenca|cairu|taperoa|
          camamu|itubera|nilo pecanha|
          itacare|ilheus|itabuna|una|
          canavieiras|comandatuba|belmonte|
          santa cruz cabralia|porto seguro|
          arraial dajuda|arraial d ajuda|
          trancoso|caraiva|eunapolis|
          itamaraju|teixeira de freitas|
          prado|alcobaca|caravelas|
          mucuri|nova vicosa|
          morro de sao paulo|boipeba|
          ilha de tinhare|ilha de itaparica|
          vera cruz|mar grande|itaparica|
          vitoria da conquista|jequie|
          brumado|guanambi|caetite|
          barreiras|luis eduardo magalhaes|
          bom jesus da lapa|santa maria da vitoria|
          juazeiro|senhor do bonfim|
          campo formoso|jacobina|
          paulo afonso|jeremoabo|
          euclides da cunha|ribeira do pombal|
          serrinha|conceicao do coite|
          itaberaba|seabra|lencois|
          mucuge|andarai|palmeiras|ibicoara|
          piata|rio de contas|
          livramento de nossa senhora|
          xique xique|barra bahia|irece|
          chapada diamantina|chapada norte|
          costa do descobrimento|costa do cacau|
          costa do dende|costa das baleias|
          reconcavo baiano|sertao baiano|litoral baiano
        `,
        "Bairros e localidades": `
          pelourinho|pelo|centro historico de salvador|
          santo antonio alem do carmo|
          comercio salvador|cidade baixa|
          cidade alta|barra salvador|ondina|
          rio vermelho salvador|amaralina|
          pituba|itaigara|caminho das arvores|
          costa azul|boca do rio|patamares|
          piata salvador|itapua|stella maris|
          praia do flamengo salvador|
          jardim de alah|armacao salvador|
          imbui|paralela salvador|
          cabula|brotas salvador|
          federacao salvador|graca salvador|
          vitoria salvador|campo grande salvador|
          nazare salvador|liberdade salvador|
          calcada salvador|ribeira salvador|
          bonfim salvador|plataforma salvador|
          periperi|paripe|sao tome de paripe
        `,
        "Praias e natureza": `
          praia do forte|guarajuba|imbassai|
          costa do sauipe|itacimirim|
          praia de jaua|arembepe|
          praia do porto da barra|
          praia do farol da barra|
          praia de ondina|praia de itapua|
          praia de stella maris|
          praia do flamengo salvador|
          praia de piata|praia de patamares|
          praia de jaguaribe salvador|
          praia de ipitanga|
          praia de vilas do atlantico|
          praia de buraquinho|
          praia de barra grande bahia|
          praia de taipu de fora|
          peninsula de marau|
          piscinas naturais de taipu|
          praia de morere|praia de cueira|
          praia de boipeba|
          primeira praia morro de sao paulo|
          segunda praia morro de sao paulo|
          terceira praia morro de sao paulo|
          quarta praia morro de sao paulo|
          praia de garapua|
          praia do espelho|praia de trancoso|
          praia dos nativos|praia dos coqueiros|
          praia de caraiva|praia de pitinga|
          praia de mucuge arraial|
          praia do taipe|praia de taperapua|
          praia de coroa vermelha|
          praia de santo andre bahia|
          praia de cumuruxatiba|
          praia de corumbau|
          praia de abrolhos|
          parque nacional marinho de abrolhos|
          chapada diamantina|vale do capao|
          morro do pai inacio|
          cachoeira da fumaca|
          cachoeira do buracao|
          cachoeira do sossego|
          cachoeira do mosquito|
          cachoeira do riachinho|
          poco azul|poco encantado|
          gruta da pratinha|gruta azul|
          gruta da lapa doce|
          pantanal marimbus|
          parque nacional da chapada diamantina|
          baia de todos os santos
        `,
        "Atrações e cultura": `
          elevador lacerda|farol da barra|
          forte de santo antonio da barra|
          museu nautico da bahia|
          mercado modelo|igreja do bonfim|
          basilica do senhor do bonfim|
          fitinhas do bonfim|
          igreja de sao francisco salvador|
          catedral basilica de salvador|
          fundacao casa de jorge amado|
          casa do rio vermelho|
          memorial das baianas de acaraje|
          museu afro brasileiro|
          museu de arte moderna da bahia|
          mam bahia|solar do unhao|
          museu de arte da bahia|
          cidade da musica da bahia|
          casa do carnaval da bahia|
          dique do tororo|arena fonte nova|
          praca castro alves|
          praca municipal salvador|
          forte de monte serrat|
          ponta de humaita|
          sorveteria da ribeira|
          parque da cidade salvador|
          parque de pituacu|
          jardim zoologico de salvador|
          centro historico de porto seguro|
          marco do descobrimento|
          passarela do descobrimento|
          passarela do alcool|
          quadrado de trancoso|
          igreja de sao joao batista trancoso|
          projeto tamar praia do forte|
          castelo garcia davila|
          reserva sapiranga|
          observacao de baleias abrolhos|
          carnaval de salvador|
          circuito barra ondina|
          circuito campo grande|
          trio eletrico|axe bahia|
          capoeira|acaraje|moqueca baiana|
          olodum|ile aiye
        `
      }
    }
  ];

  // Padroniza o texto pesquisado.
  function normalizar(valor) {
    return String(valor || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Monta o catálogo de lugares.
  const catalogo = [];

  destinos.forEach(destino => {
    Object.entries(destino.grupos).forEach(
      ([categoria, conteudo]) => {
        conteudo.split("|").forEach(valor => {
          const nome = valor.trim();
          const chave = normalizar(nome);

          if (!chave) return;

          catalogo.push({
            nome,
            chave,
            categoria,
            destino: destino.nome,
            pagina: destino.pagina
          });
        });
      }
    );
  });

  // Remove lugares repetidos.
  const unicos = new Map();

  catalogo.forEach(item => {
    const chave = item.destino + ":" + item.chave;

    if (!unicos.has(chave)) {
      unicos.set(chave, item);
    }
  });

  const lugares = [...unicos.values()];

  // Identifica erros de digitação.
  function distancia(a, b) {
    const linhas = a.length + 1;
    const colunas = b.length + 1;

    const matriz = Array.from(
      { length: linhas },
      () => Array(colunas).fill(0)
    );

    for (let i = 0; i < linhas; i++) {
      matriz[i][0] = i;
    }

    for (let j = 0; j < colunas; j++) {
      matriz[0][j] = j;
    }

    for (let i = 1; i < linhas; i++) {
      for (let j = 1; j < colunas; j++) {
        const custo =
          a[i - 1] === b[j - 1] ? 0 : 1;

        matriz[i][j] = Math.min(
          matriz[i - 1][j] + 1,
          matriz[i][j - 1] + 1,
          matriz[i - 1][j - 1] + custo
        );

        if (
          i > 1 &&
          j > 1 &&
          a[i - 1] === b[j - 2] &&
          a[i - 2] === b[j - 1]
        ) {
          matriz[i][j] = Math.min(
            matriz[i][j],
            matriz[i - 2][j - 2] + 1
          );
        }
      }
    }

    return matriz[a.length][b.length];
  }

  const ignoradas = new Set([
    "quero", "gostaria", "conhecer", "visitar",
    "viajar", "viagem", "passear", "passeio",
    "onde", "fica", "ficam", "tem", "existe",
    "lugares", "lugar", "destino", "destinos",
    "melhor", "melhores", "bonito", "bonita",
    "bonitos", "bonitas", "famoso", "famosa",
    "perto", "proximo", "proxima",
    "uma", "umas", "uns", "um",
    "para", "pra", "pro", "com",
    "de", "da", "do", "das", "dos",
    "em", "no", "na", "nos", "nas",
    "o", "a", "os", "as", "e", "por",
    "brasil", "brasileiro", "turismo",
    "turistico", "turistica"
  ]);

  function palavrasUteis(texto) {
    return normalizar(texto)
      .split(" ")
      .filter(p => p.length >= 3 && !ignoradas.has(p));
  }

  function pontuar(pesquisa, lugar) {
    const termo = lugar.chave;

    if (pesquisa === termo) return 1000;

    if (
      pesquisa.length >= 3 &&
      termo.startsWith(pesquisa)
    ) {
      return 850;
    }

    if (
      pesquisa.length >= 4 &&
      termo.includes(pesquisa)
    ) {
      return 730;
    }

    // Encontra lugares dentro de frases.
    if (
      termo.length >= 4 &&
      (" " + pesquisa + " ").includes(" " + termo + " ")
    ) {
      return 920;
    }

    const palavras = palavrasUteis(pesquisa);

    if (!palavras.length) return 0;

    const termos = palavrasUteis(termo);

    if (!termos.length) return 0;

    let soma = 0;
    let encontradas = 0;

    for (const palavra of palavras) {
      let melhor = 0;

      for (const parte of termos) {
        if (palavra === parte) {
          melhor = Math.max(melhor, 100);
          continue;
        }

        if (
          palavra.length >= 4 &&
          parte.startsWith(palavra)
        ) {
          melhor = Math.max(melhor, 85);
          continue;
        }

        if (
          palavra.length >= 4 &&
          parte.includes(palavra)
        ) {
          melhor = Math.max(melhor, 70);
          continue;
        }

        const tamanho = Math.max(
          palavra.length,
          parte.length
        );

        const limite =
          tamanho >= 9 ? 2 :
          tamanho >= 5 ? 1 : 0;

        if (
          limite &&
          Math.abs(palavra.length - parte.length) <= limite
        ) {
          const erro = distancia(palavra, parte);

          if (erro <= limite) {
            melhor = Math.max(
              melhor,
              75 - erro * 15
            );
          }
        }
      }

      if (melhor > 0) {
        encontradas++;
        soma += melhor;
      }
    }

    if (!encontradas) return 0;

    const cobertura = encontradas / palavras.length;
    const precisao = encontradas / termos.length;

    return Math.round(
      (soma / palavras.length) *
      cobertura * 6 +
      precisao * 100
    );
  }

  function pesquisar(texto, limite = 12) {
    const pesquisa = normalizar(texto);

    if (!pesquisa) return [];

    const resultados = lugares
      .map(lugar => ({
        ...lugar,
        pontuacao: pontuar(pesquisa, lugar)
      }))
      .filter(item => item.pontuacao >= 120)
      .sort((a, b) =>
        b.pontuacao - a.pontuacao ||
        a.nome.length - b.nome.length
      );

    return resultados.slice(0, limite);
  }

  window.AlemBuscaAnterior = {pesquisar, normalizar};
})();
