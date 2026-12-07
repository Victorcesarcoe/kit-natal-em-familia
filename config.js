/* =====================================================================
   CONFIG DO PRODUTO: Kit Natal em Família
   Tudo que é específico do produto está neste arquivo. Para um novo produto,
   duplique a pasta modelo-base e preencha um arquivo igual a este.
   Marcações nos textos: {preco} {produto} {dias} {email} {reembolso} e **negrito**.
   ===================================================================== */
window.PRODUTO = {

  /* ---- 1. AJUSTES ---- */
  ajustes: {
    preview: false           // true = mostra a faixa de prévia e NÃO dispara o pixel. Mude para false ao publicar.
  },

  /* ---- 2. MARCA E RODAPÉ ---- */
  marca: {
    produto: 'Kit Natal em Família',
    etiquetaTopo: 'PDF para imprimir',
    /* DADOS REAIS DO VENDEDOR: preencha antes de divulgar. Vazio = não aparece no rodapé (nada é inventado). */
    empresa: '',             // vazio de propósito: o rodapé mostra só o nome da marca (decisão do dono)
    documento: '',           // vazio de propósito: sem CPF/CNPJ no rodapé (decisão do dono)
    exigirIdentificacao: false, // false = não lista empresa e documento como pendência na faixa de prévia
    emailSuporte: 'contato.kitnatal@gmail.com',
    links: [                 // sem url o link não aparece no rodapé
      { texto: 'Termos de uso', url: 'termos.html' },
      { texto: 'Política de privacidade', url: 'privacidade.html' }
    ],
    aviso: 'Este site não é afiliado ao Facebook, ao Instagram nem à Meta. O arquivo é seu: imprima quantas vezes quiser. Não é permitido copiar e revender.'
  },

  /* ---- 3. SEO ---- */
  seo: {
    titulo: 'Kit Natal em Família',
    descricao: 'Carta ao Papai Noel, envelope para dobrar e atividades de Natal para crianças de 3 a 8 anos. Kit em PDF com 23 páginas.'
  },

  /* ---- 4. PREÇO, CHECKOUT E ORDER BUMP ---- */
  comercial: {
    preco: 19.90,
    garantiaDias: 7,
    textoBotao: 'Quero o Kit por {preco}',
    /* ÚNICO campo do link de compra: todos os botões da página (topo, barra fixa, oferta, final) usam este valor. */
    checkoutUrl: 'https://pay.cakto.com.br/gb69duh_1413655',   // link do checkout da Cakto (Kit Natal em Família)
    reembolsoUrl: 'https://reembolso.cakto.com.br',  // onde o comprador pede o reembolso (usado no texto da garantia)
    notaPagamento: 'Total no checkout: {preco}, já com a taxa de serviço de R$ 0,99 da plataforma de pagamento. Pix ou cartão, à vista.',
    bump: {                  // o bump é configurado dentro da Cakto; aqui é só o aviso. Use null para esconder.
      nome: 'Cartões de Carinho — Natal em Família',
      preco: 9.90,
      texto: '10 cartões natalinos com mensagem pronta, para imprimir, assinar e entregar a avós, padrinhos, professores e pessoas especiais'
    }
  },

  /* ---- 5. RASTREAMENTO ---- */
  rastreamento: {
    pixelId: '1120527730794507',      // ID do pixel da Meta, só números
    viewContentSecao: 'conteudo',      // ViewContent dispara quando esta seção aparece na tela
    eventoCliqueComprar: 'ClicouComprar', // evento próprio de clique; '' desliga
    repassarParametros: true           // repassa utm_* e fbclid da página para o link do checkout
    /* InitiateCheckout e Purchase NÃO são enviados pela página: são da Cakto (checkout aprovado). */
  },

  /* ---- 6. ORDEM DAS SEÇÕES (tire ou mude a ordem à vontade) ---- */
  secoes: ['hero', 'entrega', 'momento', 'destaques', 'passos', 'conteudo', 'galeria', 'publico', 'oferta', 'garantia', 'faq', 'fecho'],

  /* ---- 7. TEXTOS E IMAGENS DE CADA SEÇÃO ---- */
  hero: {
    titulo: 'O Natal passa. As lembranças ficam.',
    subtitulo: 'Crie um momento especial com seu filho escrevendo a cartinha para o Papai Noel, desenhando e preparando uma surpresa para essa época tão especial.',
    apoio: '**Kit Natal em Família:** 23 páginas em PDF com cartas ao Papai Noel, envelope para dobrar e atividades de Natal, para imprimir em casa.',
    micro: 'PDF na hora · Garantia de {dias} dias · Imprima quantas vezes quiser',
    imagens: {               // com esquerda e direita: 3 imagens em leque; só centro: uma imagem
      esquerda: { src: 'imagens/carta.jpg', alt: 'Página da carta ao Papai Noel com os 4 presentes' },
      direita:  { src: 'imagens/envelope.jpg', alt: 'Envelope para recortar e dobrar' },
      centro:   { src: 'imagens/capa.jpg', alt: 'Capa do Kit Natal em Família' }
    }
  },

  /* Aviso de entrega digital: aparece logo abaixo do topo e dentro da oferta. */
  entrega: {
    texto: '**Produto digital em PDF.** Após a confirmação do pagamento, você recebe o acesso ao material para imprimir e utilizar em casa. Nenhum produto físico será enviado.'
  },

  momento: {
    citacao: 'O Natal está chegando... e ainda dá tempo de fazer essa lembrança juntos.',
    texto: 'O Kit Natal em Família transforma essa espera em um momento de verdade: escrever a carta, desenhar o pedido, dobrar o envelope e entregar. Tudo pronto para imprimir, sem preparar nada.'
  },

  /* Páginas reais do PDF em tamanho grande. Cada item: imagem principal + miniaturas (também páginas reais). */
  destaques: {
    titulo: 'Veja o que você vai imprimir',
    texto: 'Estas são páginas reais do PDF, do jeito que chegam até você para imprimir.',
    itens: [
      { titulo: 'Carta ao Papai Noel', texto: 'A carta completa traz os 4 presentes e um espaço para desenhar. Também vêm uma versão de desenhar, para os menores, e uma decorada para colorir.',
        img: 'imagens/destaque-carta.jpg', alt: 'Página da carta ao Papai Noel com os 4 presentes',
        minis: [
          { img: 'imagens/min-carta-desenhar.jpg', alt: 'Carta ao Papai Noel para desenhar' },
          { img: 'imagens/min-carta-decorada.jpg', alt: 'Carta ao Papai Noel decorada para colorir' }
        ] },
      { titulo: 'Envelope para recortar e dobrar', texto: 'Com linhas de corte e de dobra, cabe a carta A4 dobrada. Vai junto uma página "Uma carta do Papai Noel" para o adulto preencher.',
        img: 'imagens/destaque-envelope.jpg', alt: 'Envelope para recortar e dobrar',
        minis: [
          { img: 'imagens/min-resposta.jpg', alt: 'Página Uma carta do Papai Noel' }
        ] },
      { titulo: 'Atividades para colorir', texto: 'São 8 desenhos de Natal para pintar, além de labirintos e liga-pontos.',
        img: 'imagens/destaque-colorir.jpg', alt: 'Desenho do Papai Noel para colorir',
        minis: [
          { img: 'imagens/min-arvore.jpg', alt: 'Árvore de Natal para colorir' },
          { img: 'imagens/min-boneco.jpg', alt: 'Boneco de neve para colorir' },
          { img: 'imagens/min-rena.jpg', alt: 'Rena para colorir' }
        ] }
    ],
    botao: true
  },

  passos: {
    titulo: 'Quatro passos, uma tarde',
    itens: [
      { titulo: 'Escrevam a carta', texto: 'Três modelos: completa, de desenhar para os menores e decorada para colorir' },
      { titulo: 'Peçam com a regra dos 4 presentes', texto: 'Algo que quer, algo de que precisa, algo para vestir e algo para ler' },
      { titulo: 'Recortem e dobrem o envelope', texto: 'Com linhas de corte e dobra, para a criança montar com ajuda' },
      { titulo: 'Entreguem do jeito da família', texto: 'E, se quiserem, preencham a página "Uma carta do Papai Noel" como resposta' }
    ]
  },

  conteudo: {
    titulo: 'O que vem no kit',
    numeros: [
      { valor: '3', rotulo: 'cartas ao Papai Noel' },
      { valor: '12', rotulo: 'atividades de Natal' },
      { valor: '23', rotulo: 'páginas no total' }
    ],
    itens: [
      '**3 cartas ao Papai Noel:** a completa com os 4 presentes, a de desenhar para os menores e a decorada para colorir',
      '**Envelope para recortar e dobrar**, com linhas de corte e de dobra',
      '**Uma carta do Papai Noel**, página para o adulto preencher e entregar à criança',
      '**8 desenhos para colorir:** Papai Noel, árvore, boneco de neve, rena, casinha de gengibre, meia, sino e a estrela de Belém',
      '**2 labirintos e 2 liga-pontos** de Natal',
      '**Contagem regressiva** de 24 dias e **Meu Natal de coração**, com gratidão e boas ações'
    ],
    extras: {
      titulo: 'Também incluído',
      itens: [
        '**10 etiquetas de presente** para recortar, pintar e escrever',
        '**Certificado** de Ajudante do Papai Noel',
        '**Guia para pais e avós**, com o passo a passo'
      ]
    }
  },

  galeria: {
    titulo: 'E tem mais dentro do PDF',
    texto: 'Mais páginas reais do kit. Deslize para ver.',
    paginas: [
      { img: 'imagens/contagem.jpg', alt: 'Contagem regressiva de 24 dias para o Natal', legenda: 'Contagem regressiva' },
      { img: 'imagens/coracao.jpg', alt: 'Página Meu Natal de coração', legenda: 'Meu Natal de coração' },
      { img: 'imagens/labirinto.jpg', alt: 'Labirinto de Natal', legenda: 'Labirintos' },
      { img: 'imagens/pontos.jpg', alt: 'Liga-pontos da árvore de Natal', legenda: 'Liga-pontos' },
      { img: 'imagens/etiquetas.jpg', alt: 'Etiquetas de presente', legenda: 'Etiquetas de presente' },
      { img: 'imagens/certificado.jpg', alt: 'Certificado de Ajudante do Papai Noel', legenda: 'Certificado' }
    ]
  },

  publico: {
    titulo: 'Para quem é',
    sim: { titulo: 'É para você se…', itens: [
      'tem crianças de 3 a 8 anos em casa, ou netos, sobrinhos e afilhados;',
      'quer um momento de Natal em família, sem preparar nada;',
      'tem impressora, ou imprime em papelaria.'
    ] },
    nao: { titulo: 'Talvez não seja se…', itens: [
      'procura um produto físico, como livro ou brinquedo;',
      'quer um aplicativo ou jogo para tela.'
    ] },
    nota: 'O kit é aberto a qualquer família. O Natal é o tema; a última página de colorir traz a estrela de Belém para quem quiser conversar sobre o nascimento de Jesus.'
  },

  oferta: {
    titulo: 'Comece o Natal hoje',
    nome: 'Kit Natal em Família',
    unidade: 'pagamento único, PDF na hora',
    itens: [
      '3 cartas ao Papai Noel e envelope para dobrar',
      '8 desenhos, 2 labirintos e 2 liga-pontos',
      'Contagem regressiva, etiquetas e certificado',
      'Garantia de {dias} dias'
    ],
    aviso: 'O Natal é dia 25. Imprima esta semana e deixe tempo para escrever, desenhar e montar o envelope.'
  },

  garantia: {
    titulo: 'Garantia de {dias} dias',
    texto: 'Se o kit não for o que você esperava, peça o reembolso em até {dias} dias depois da compra, em {reembolso}, com o e-mail ou o telefone usado no pedido. O valor é devolvido.'
  },

  faq: {
    titulo: 'Perguntas frequentes',
    itens: [
      { p: 'Para que idade é?', r: 'Para crianças de 3 a 8 anos. Os menores contam o que querem e o adulto escreve; os maiores já escrevem a própria carta.' },
      { p: 'O Papai Noel responde de verdade?', r: 'Não. O kit traz a página "Uma carta do Papai Noel" para o adulto preencher e entregar à criança. O envio e a surpresa ficam por conta da sua família.' },
      { p: 'Como recebo o kit?', r: 'Você recebe o acesso por e-mail, logo depois da confirmação do pagamento. No Pix e no cartão costuma ser imediato. É um arquivo digital: nenhum produto físico é enviado.' },
      { p: 'Preciso de impressora?', r: 'Sim, as cartas, o envelope e os desenhos funcionam impressos, em casa ou em papelaria. Para o envelope, um papel um pouco mais firme ajuda, mas o papel comum também serve.' },
      { p: 'Que tamanho de papel usa?', r: 'A4. Cabe uma carta A4 dobrada em 3 partes e depois ao meio dentro do envelope.' },
      { p: 'É um kit religioso?', r: 'O tema é o Natal e o Papai Noel. A última página de colorir traz a estrela de Belém, para quem quiser conversar sobre o nascimento de Jesus.' },
      { p: 'O que é o adicional que aparece no checkout?', r: 'São os Cartões de Carinho, 10 cartões natalinos em outro PDF. É opcional: você só leva se marcar a caixinha antes de pagar.' },
      { p: 'Por quanto tempo posso usar?', r: 'O arquivo é seu: baixe, guarde e imprima quantas vezes quiser para a sua família. Não é permitido copiar e revender o material.' },
      { p: 'E se eu não gostar?', r: 'Você tem {dias} dias de garantia, contados da compra. Peça o reembolso em {reembolso}, com o e-mail ou o telefone usado no pedido.' },
      { p: 'Como o pagamento é feito?', r: 'Pela plataforma de checkout, que processa o pagamento por Pix ou cartão, à vista. Nós não guardamos dados de cartão.' },
      { p: 'Por que aparece uma taxa de serviço no checkout?', r: 'É uma taxa fixa de R$ 0,99 cobrada pela plataforma de pagamento em cada pedido. Ela já está incluída no valor de {preco}: o total que você paga no checkout é {preco}. Se pedir reembolso, a taxa também volta para você.' }
    ]
  },

  fecho: {
    titulo: 'Uma carta, um envelope, um Natal junto',
    texto: 'Imprima hoje e escrevam a carta ainda esta semana.',
    assinatura: 'O Natal passa. As lembranças ficam.'
  }
};
