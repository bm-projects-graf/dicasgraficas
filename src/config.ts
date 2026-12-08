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
