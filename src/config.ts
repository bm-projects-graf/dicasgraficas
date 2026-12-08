// ============================================
//  Configuração do site
// ============================================

// ---- Google AdSense ----
// ID de editor (formato "ca-pub-0000000000000000").
// Com este valor preenchido, o código do AdSense é carregado em todas as
// páginas: é o que permite à Google avaliar o site. Se ficar vazio, nada
// do AdSense é carregado.
//
// Atenção: depois de a conta ser aprovada, se os "Anúncios automáticos"
// estiverem ligados na conta AdSense, a Google começa a mostrar anúncios
// sozinha, sem nenhuma alteração aqui. Para usar só os blocos manuais
// abaixo, desliga os anúncios automáticos na conta.
export const ADSENSE_CLIENT = 'ca-pub-4273939150309967';

// ---- Blocos de anúncios manuais ----
// Cada posição só aparece no site quando tiver aqui o ID do bloco
// (o número "data-ad-slot" que o AdSense mostra ao criar um bloco de
// anúncios, por exemplo "1234567890"). Vazio = essa posição não existe:
// não fica espaço em branco nem código a mais na página.
//
//  artigoMeio  a meio do artigo, antes de um subtítulo (só em artigos longos)
//  artigoFim   no fim do artigo, antes de "Continua a ler"
//  listagem    nas páginas de listagem (artigos e categorias), depois da grelha
//  ferramenta  nas páginas de ferramentas, no fim do texto explicativo
export type AdSlotName = 'artigoMeio' | 'artigoFim' | 'listagem' | 'ferramenta';

export const ADSENSE_SLOTS: Record<AdSlotName, string> = {
  artigoMeio: '',
  artigoFim: '',
  listagem: '',
  ferramenta: ''
};

// ---- Publicidade própria ----
// Blocos gratuitos das empresas do autor: o logótipo e o site, e o bloco todo
// leva ao site da marca, num separador novo (src/components/HouseAd.astro).
// Ficam nas posições artigoFim, ferramenta e listagem, uma marca por página,
// e só quando essa posição não tem bloco do AdSense: nunca há dois anúncios
// seguidos. Um patrocinador pago entra da mesma forma, como mais uma marca.
//
// Logótipos em public/publicidade/, gerados pelo publicidade-logos.mjs (pasta
// spectral-test) com o dobro do tamanho mostrado. largura e altura são o
// tamanho mostrado, em píxeis.
export type MarcaId = 'ondaGrafe' | 'yuskin' | 'healthyPlanet';

export interface Marca {
  nome: string;
  /** Para onde o bloco leva. */
  url: string;
  /** O endereço, tal como aparece escrito no bloco. */
  site: string;
  logo: { src: string; largura: number; altura: number };
  /** Cor do filete do bloco (a do logótipo). */
  cor: string;
  /**
   * Linha de identificação por baixo do endereço, quando a lei a exige.
   * Yuskin: o Regulamento ERS n.º 1058/2016 (art. 2.º) obriga a publicidade de
   * quem está registado na ERS a indicar o nome ou firma e a designação
   * comercial, o n.º de registo na ERS, o n.º da licença de funcionamento
   * (quando a houver) e a morada, em letra de 9 pontos ou mais (art. 4.º).
   */
  identificacao?: string;
}

export const MARCAS: Record<MarcaId, Marca> = {
  ondaGrafe: {
    nome: 'Onda Grafe',
    url: 'https://ondagrafe.pt/',
    site: 'ondagrafe.pt',
    logo: { src: '/publicidade/onda-grafe.png', largura: 261, altura: 32 },
    cor: '#149CDC'
  },
  yuskin: {
    nome: 'Yuskin',
    url: 'https://yuskin.pt/',
    site: 'yuskin.pt',
    logo: { src: '/publicidade/yuskin.png', largura: 173, altura: 49 },
    cor: '#DCAC9C',
    identificacao:
      'Suzel Monteiro (Yuskin) · Registo ERS n.º E174842 · Urb. Jardim da Amoreira, Rua Maria Severa 16, Loja 1, 2620-515 Ramada'
  },
  healthyPlanet: {
    nome: 'Healthy Planet',
    url: 'https://healthyplanet.pt/',
    site: 'healthyplanet.pt',
    logo: { src: '/publicidade/healthy-planet.png', largura: 137, altura: 62 },
    cor: '#3CAC7C'
  }
};

// Que marca aparece em cada tipo de página:
//   uma marca (ex.: 'ondaGrafe')  sempre essa
//   'rodar'                       as marcas de MARCAS_A_RODAR alternam, página a página
//   null                          nenhuma
export const PUBLICIDADE_PROPRIA: Record<'artigos' | 'ferramentas' | 'listagens', MarcaId | 'rodar' | null> = {
  artigos: 'rodar',
  ferramentas: 'ondaGrafe', // quem usa as ferramentas costuma precisar de uma gráfica
  listagens: 'rodar'
};

// Por esta ordem. Cada marca fica com cerca de um terço das páginas que rodam.
export const MARCAS_A_RODAR: MarcaId[] = ['ondaGrafe', 'yuskin', 'healthyPlanet'];

// ---- Google Analytics 4 ----
// ID de medição do fluxo de dados (formato "G-XXXXXXXXXX").
// O Analytics só é carregado depois de o visitante aceitar no aviso de
// cookies (ver src/components/ConsentHead.astro). Vazio = nunca é carregado
// e o aviso não aparece.
export const GA_MEASUREMENT_ID = 'G-8NVSJF2VZ6';

// ---- Consentimento ----
// Muda a versão sempre que mudar aquilo que se pede ao visitante
// (por exemplo, quando o aviso passar a incluir publicidade): quem já
// tinha escolhido volta a ser perguntado.
export const CONSENT_VERSION = 1;
// Ao fim deste tempo, a escolha caduca e o aviso volta a aparecer.
export const CONSENT_MAX_AGE_DAYS = 180;
