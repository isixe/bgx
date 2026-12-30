export const translations = {
  appName: 'BGX',
  appSubtitle: 'Removedor de Fundo',
  pageTitle: 'BGX - Removedor de Fundo',
  privacyBadge: 'Processamento local, privacidade protegida',

  heroBadge: 'Totalmente gratuito, sem registro',
  heroTitle: 'Remoção de fundo com IA',
  heroDescription:
    'Use modelos de IA avançados para identificar e remover o fundo das imagens automaticamente. Suporta retratos, produtos, fotos de e-commerce e mais',

  featuresTitle: 'Recursos',
  featurePrivacy: 'Privacidade',
  featurePrivacyDesc:
    'Todo o processamento é feito localmente, as imagens nunca são enviadas para servidores',
  featureSpeed: 'Extremamente rápido',
  featureSpeedDesc: 'Impulsionado por WebAssembly e aceleração de GPU para resultados rápidos',
  featureFormats: 'Suporte a vários formatos',
  featureFormatsDesc: 'Suporta JPG, PNG, WebP, BMP, TIFF e outros formatos comuns',
  featureExport: 'Exportação flexível',
  featureExportDesc: 'Exporte em formatos PNG, JPG e WebP',

  benefitsTitle: 'Processamento em lote suportado',
  benefitsSubtitle: 'Sem instalação de programas, basta abrir o navegador',
  benefitNoInstall: 'Sem instalação',
  benefitNoPayment: 'Sem pagamento',
  benefitNoRegister: 'Sem registro',
  benefitFree: 'Totalmente gratuito',

  useCasesTitle: 'Casos de uso',
  useCaseCreative: 'Design criativo',
  useCaseCreativeDesc: 'Pôsteres, banners, composições',
  useCaseBusiness: 'Escritório e negócios',
  useCaseBusinessDesc: 'Apresentações, currículos, folhetos',
  useCasePhoto: 'Edição de fotos',
  useCasePhotoDesc: 'Retoque de retratos, troca de fundo',

  uploaderTitle: 'Clique ou arraste para enviar',
  uploaderSubtitle: 'Suporta JPG, PNG, WebP, até 30MB',
  uploaderPaste: 'Ou pressione Ctrl+V para colar a imagem',
  modelLabel: 'Modelo:',
  uploaderDrop: 'Solte para enviar a imagem',
  errorUnsupportedFormat:
    'Formato de imagem não suportado. Envie JPG, PNG, WebP, BMP, TIFF, SVG, AVIF ou HEIC.',
  errorFileTooLarge: 'O tamanho da imagem não pode exceder 30MB',
  errorReadFailed: 'Falha ao ler a imagem',
  errorSourceFileMissing: 'Arquivo de origem não encontrado. Ele pode ter sido movido ou excluído.',
  sourceFileMissing: 'Imagem de origem indisponível',

  modelSelectorTitle: 'Selecionar modelo',
  modelOutputSize: 'Tamanho de saída',
  modelSwitchHint: 'Reprocessamento automático após a troca',
  modelResolution: 'px',

  modelGroup: {
    u2net: 'Série U2Net',
    u2netDesc: 'Redes de segmentação clássicas, rápidas e ideais para o dia a dia',
    isnet: 'Série ISNet',
    isnetDesc: 'Modelos de alta resolução com detalhes mais refinados',
    bria: 'Série BRIA RMBG',
    briaDesc: 'Remoção de fundo profissional com a melhor qualidade',
    ben2: 'Série BEN2',
    ben2Desc: 'Segmentação de ponta com bordas suaves e detalhadas',
    modnet: 'Série MODNet',
    modnetDesc: 'Matting de retratos em tempo real, ideal para pessoas e selfies',
    inspyrenet: 'Série InSPyReNet',
    inspyrenetDesc:
      'Segmentação ACCV 2022 com excelente tratamento de cabelos e bordas translúcidas',
  },

  model: {
    u2netp: {
      desc: 'Modelo leve, rápido, adequado para a maioria dos cenários',
    },
    u2net: {
      desc: 'Modelo de alta precisão, melhor qualidade, porém processamento mais lento',
    },
    u2net_human_seg: {
      desc: 'Especializado em segmentação de pessoas',
    },
    silueta: {
      desc: 'Modelo leve de silhueta',
    },
    'isnet-general-use': {
      desc: 'Modelo de uso geral de alta precisão',
    },
    'isnet-anime': {
      desc: 'Otimizado para animes e ilustrações',
    },
    large: {
      desc: 'Modelo grande do imgly, qualidade máxima',
    },
    medium: {
      desc: 'Modelo médio do imgly, equilíbrio entre qualidade e velocidade',
    },
    small: {
      desc: 'Modelo pequeno do imgly, prioriza a velocidade',
    },
    PPModnet_MobileNetV2: {
      desc: 'Segmentação leve de retratos do PaddlePaddle',
    },
    'bria-rmbg': {
      desc: 'Modelo BRIA AI RMBG, remoção de fundo de alta qualidade para uso geral',
    },
    'bria-rmbg-fp16': {
      desc: 'Versão BRIA RMBG FP16, meia precisão com boa qualidade e menor tamanho',
    },
    'bria-rmbg-quantized': {
      desc: 'Versão quantizada do BRIA RMBG, menor tamanho com qualidade aceitável',
    },
    'ben2-fp16': {
      desc: 'Excelente para separar detalhes finos como cabelos e pelos, com download menor',
    },
    'ben2-fp32': {
      desc: 'Excelente para separar detalhes finos como cabelos e pelos, com bordas mais limpas',
    },
    modnet: {
      desc: 'Matting de retratos sem trimap, excelente em cabelos semitransparentes e mantém bordas naturais',
    },
    'inspyrenet-res2net50': {
      desc: 'Backbone Res2Net50 a 384px, ótima retenção de detalhes com velocidade moderada',
    },
  },

  processingTitle: 'Processando...',
  processingFirstTime:
    'O primeiro uso requer o download dos arquivos do modelo, pode levar alguns minutos',
  processingInProgress: 'Processamento em andamento',
  processingWaitHint: 'Aguarde, a exportação estará disponível após o processamento',
  cancel: 'Cancelar processamento',
  cancelProcessing: 'Cancelar processamento',
  startProcessing: 'Iniciar processamento',
  reprocess: 'Reprocessar',

  exportTitle: 'Exportar imagem',
  formatPng: 'PNG',
  formatPngDesc: 'Fundo transparente, qualidade sem perdas',
  formatJpg: 'JPG',
  formatJpgDesc: 'Fundo branco, boa compatibilidade',
  formatWebp: 'WebP',
  formatWebpDesc: 'Menor tamanho, navegadores modernos',
  downloadImage: 'Baixar imagem',
  copyToClipboard: 'Copiar para a área de transferência (PNG)',
  copied: 'Copiado para a área de transferência',
  copyFailed:
    'Não foi possível copiar para a área de transferência, possivelmente devido a restrições do navegador. Clique em "Baixar imagem" para salvar.',
  clipboardHint:
    '* A cópia para a área de transferência sempre usa o formato PNG para preservar a transparência',
  processNewImage: 'Processar nova imagem',

  previewTitle: 'Comparação de pré-visualização',
  previewOriginal: 'Original',
  previewResult: 'Resultado',
  previewDragHint: 'Arraste o controle deslizante para comparar antes e depois',
  previewBackground: 'Fundo da pré-visualização',
  backgroundTransparent: 'Transparente',
  backgroundBlack: 'Preto',
  backgroundWhite: 'Branco',
  backgroundCustom: 'Cor personalizada',
  previewBackgroundPosition: 'Posição do controle de fundo',
  previewBackgroundPositionDesc: 'Escolha em qual borda o controle de fundo se recolhe',
  backgroundPositionTop: 'Topo',
  backgroundPositionBottom: 'Base',
  backgroundPositionLeft: 'Esquerda',
  backgroundPositionRight: 'Direita',
  backgroundImage: 'Imagem personalizada',
  backgroundImageClear: 'Remover fundo da imagem',
  backgroundImageScope: 'Escopo do fundo em imagem',
  backgroundImageScopeDesc:
    'Escolha se o fundo em imagem enviado se aplica apenas à imagem atual ou a todas as imagens',
  backgroundImageScopeItem: 'Imagem atual',
  backgroundImageScopeGlobal: 'Todas as imagens',
  processingHint: 'Processando...',
  processingModelDownload: 'O primeiro uso requer o download dos arquivos do modelo',

  errorTitle: 'Erro',

  footerText: 'Desenvolvido com ONNX Runtime Web • Todo o processamento é feito localmente',

  settings: 'Configurações',
  modelsPageTitle: 'Configurações de modelos',
  checkStatus: 'Verificar',
  checking: 'Verificando...',
  available: 'Disponível',
  unavailable: 'Indisponível',
  download: 'Baixar',
  delete: 'Excluir',
  downloading: 'Baixando...',
  downloaded: 'Baixado',
  notDownloaded: 'Não baixado',
  retry: 'Tentar novamente',
  modelDownloadingTitle: 'Baixando modelo',
  modelDownloadingDesc: 'O primeiro uso requer o download do arquivo do modelo, aguarde...',
  modelDeletedReDownload: 'O modelo foi excluído, baixando novamente...',
  modelDownloadFailed: 'Falha ao baixar o modelo, verifique sua conexão de rede e tente novamente',
  modelDownloadFailedTitle: 'Falha no download',
  cancelDownload: 'Cancelar',
  saving: 'Armazenando em cache...',
  defaultModel: 'Padrão',
  setAsDefault: 'Definir como modelo padrão',

  language: 'Idioma',
  languageZh: '中文',
  languageEn: 'English',
  languageJa: '日本語',
  languageRu: 'Русский',
  languagePt: 'Português',
  languageEs: 'Español',

  darkMode: 'Modo escuro',
  lightMode: 'Modo claro',

  settingsGeneral: 'Geral',
  settingsGeneralDesc: 'Gerencie as preferências gerais do aplicativo.',
  settingsCheckUpdates: 'Verificar atualizações ao iniciar',
  settingsCheckUpdatesDesc:
    'Verifica automaticamente novas versões no GitHub quando o aplicativo é iniciado.',
  settingsCurrentVersion: 'Versão atual',
  updateCheckNow: 'Verificar atualizações',
  updateChecking: 'Verificando…',
  updateUpToDate: 'Você está na versão mais recente',
  updateAvailable: 'Nova versão disponível',
  updateCheckFailed: 'Não foi possível verificar atualizações. Tente novamente mais tarde.',
  updateNoticeDesc:
    'Uma nova versão do aplicativo desktop está disponível. Baixe-a para obter os recursos e correções mais recentes.',
  updateDownload: 'Baixar',
  updateDismiss: 'Dispensar',
  settingsModelSettings: 'Configurações de modelos',
  settingsAbout: 'Sobre',
  settingsRelatedTools: 'Ferramentas relacionadas',
  settingsPerformance: 'Desempenho',
  settingsPerformanceDesc: 'Controla quantas imagens são processadas ao mesmo tempo.',
  settingsConcurrencyDesc:
    'Valores maiores concluem lotes mais rápido, mas usam mais memória, pois cada trabalho paralelo mantém sua própria cópia do modelo.',
  gpuAcceleration: 'Aceleração de GPU',
  gpuAccelerationDesc:
    'Usa a GPU (WebGPU) para acelerar o processamento. Volta para a CPU automaticamente quando indisponível.',
  gpuFallbackNotice: 'A aceleração de GPU não está disponível aqui, alternado para a CPU.',
  gpuFallbackInsecure:
    'A WebGPU exige um contexto seguro: abra esta página via localhost ou HTTPS.',
  gpuFallbackUnsupported: 'Este navegador não expõe a WebGPU.',
  cpuConcurrency: 'Concorrência de CPU',
  gpuConcurrency: 'Concorrência de GPU',
  settingsGpuConcurrencyDesc:
    'Medido na WebGPU: aumentar a concorrência de GPU nunca melhorou o rendimento, apenas enfileirava as imagens e deixava cada uma mais lenta.',
  preloadModels: 'Pré-carregar modelos',
  settingsPreloadDesc:
    'Aquece workers ociosos quando um lote está na fila, para o processamento começar mais rápido. Usa mais memória.',
  keyboardMode: 'Teclas do teclado',
  keyboardModeDesc:
    'Quais teclas movem o eixo de comparação e alternam entre resultados. As setas usam ↑ ↓ para trocar de imagem e ← → para deslizar; o WASD usa W S e A D.',
  relatedToolsSubtitle:
    'Aqui estão alguns dos meus outros projetos. Se você se interessa por ferramentas de processamento de imagens, sinta-se à vontade para conhecê-las.',
  toolImageDashName: 'Image Dash',
  toolImageDashDesc:
    'Busca reversa de imagens e textos - encontre qualquer imagem rapidamente com busca reversa no Google, Yandex, Bing e mais',
  toolBg2xName: 'bg2x',
  toolBg2xDesc:
    'Supersseração de imagens com IA - ferramenta gratuita e focada em privacidade que amplia imagens em até 4x sem perdas',
  toolPicNookName: 'PicNook',
  toolPicNookDesc:
    "Caixa de ferramentas de imagens no navegador - gratuita e com foco em privacidade, cobre recorte, ajuste de cores, redimensionamento, marca d'água, conversão de formatos e mais, tudo localmente",
  toolInpaintXName: 'InpaintX',
  toolInpaintXDesc:
    "Retoque e remoção de marca d'água - ferramenta de retoque baseada em navegador para apagar marcas d'água e objetos indesejados com preenchimento inteligente",

  aboutTitle: 'Sobre o BGX',
  aboutDescription:
    'Uma ferramenta gratuita de remoção de fundo com IA e foco em privacidade. Todo o processamento acontece localmente no seu navegador.',
  aboutGithub: 'Repositório no GitHub',
  aboutVersion: 'Versão',
  aboutLicense: 'Licença',
  aboutTechStack: 'Tecnologias',
  aboutAuthor: 'Autor',
  aboutAuthorName: 'isixe',
  aboutClose: 'Fechar configurações',

  selectAll: 'Selecionar tudo',
  back: 'Voltar',
  previousImage: 'Imagem anterior',
  nextImage: 'Próxima imagem',
  batchEmpty: 'Nenhuma imagem ainda',
  batchProgress: 'Progresso',
  batchProgressFailed: 'falharam',
  batchConcurrency: 'Paralelo',
  batchStatusCompleted: 'Concluído',
  batchStatusFailed: 'Falhou',
  batchStatusPending: 'Pendente',
  batchStatusCancelled: 'Cancelado',
  batchExport: 'Exportar',
  batchExportAll: 'Exportar tudo',
  batchExportSelected: 'Exportar selecionadas',
  batchExportZip: 'Exportar como ZIP',
  batchExportSaveDialogTitle: 'Selecione uma pasta para salvar as imagens',
  batchExportZipSaveDialogTitle: 'Selecione onde salvar o arquivo ZIP',
  batchExportSaveFailed: 'Falha ao salvar as imagens. Tente novamente.',
  batchExportSaveSuccess: 'Imagens salvas com sucesso.',
  batchExportZipSuccess: 'ZIP exportado com sucesso.',
  batchExportSelectedZip: 'Exportar selecionadas como ZIP',
  batchExportAllZip: 'Exportar tudo como ZIP',
  batchExportZipping: 'Compactando',
  batchExportConfirmTitle: 'Confirmar exportação',
  batchExportConfirmMessage:
    'Há {remaining} imagem(ns) não concluída(s) na lista. Exportar apenas as {completed} imagem(ns) concluída(s)?',
  batchExportConfirmOk: 'Exportar',
  batchExportConfirmCancel: 'Cancelar',

  desktopApp: 'Aplicativo desktop',

  downloadPage: {
    documentTitle: 'BGX - Baixar aplicativo desktop',
    title: 'BGX Desktop',
    subtitle:
      'O aplicativo desktop completo com remoção de fundo offline, com o mesmo motor de IA da versão web.',
    versionLabel: 'Última versão',
    recommended: 'Compatível com seu sistema',
    loading: 'Carregando a versão mais recente…',
    loadFailed:
      'Não foi possível carregar as informações da versão. Verifique sua rede e tente novamente.',
    retry: 'Tentar novamente',
    windows: 'Windows',
    macOS: 'macOS',
    linux: 'Linux',
    kindWinInstaller: 'Instalador (x64)',
    kindWinPortable: 'Executável portátil',
    kindMacDmg: 'Imagem de disco (DMG)',
    kindMacZip: 'Arquivo (ZIP)',
    kindLinuxAppImage: 'AppImage',
    kindLinuxDeb: 'Pacote Debian (.deb)',
    download: 'Baixar',
    noAssets: 'Nenhum arquivo para download desta plataforma na versão mais recente.',
    footerNote: 'Os arquivos são baixados diretamente do GitHub Release mais recente.',
    backToWeb: 'Abrir a versão web',
    featureOffline: 'Funciona totalmente offline após a instalação',
    featureBatch: 'Processamento em lote com os mesmos modelos de IA',
    featureFree: 'Gratuito e de código aberto, sem necessidade de conta',
  },
} as const;

export type TranslationKey = keyof typeof translations;
