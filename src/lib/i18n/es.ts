export const translations = {
  appName: 'BGX',
  appSubtitle: 'Eliminador de Fondo',
  pageTitle: 'BGX - Eliminador de Fondo',
  privacyBadge: 'Procesamiento local, privacidad protegida',

  heroBadge: 'Completamente gratis, sin registro',
  heroTitle: 'Eliminación de fondo con IA',
  heroDescription:
    'Usa modelos de IA avanzados para identificar y eliminar automáticamente el fondo de las imágenes. Compatible con retratos, productos, imágenes de e-commerce y más',

  featuresTitle: 'Características',
  featurePrivacy: 'Privacidad',
  featurePrivacyDesc:
    'Todo el procesamiento se realiza localmente, las imágenes nunca se suben a servidores',
  featureSpeed: 'Ultrarrápido',
  featureSpeedDesc: 'Impulsado por WebAssembly y aceleración por GPU para resultados rápidos',
  featureFormats: 'Soporte de múltiples formatos',
  featureFormatsDesc: 'Compatible con JPG, PNG, WebP, BMP, TIFF y otros formatos comunes',
  featureExport: 'Exportación flexible',
  featureExportDesc: 'Exporta en formatos PNG, JPG y WebP',

  benefitsTitle: 'Procesamiento por lotes compatible',
  benefitsSubtitle: 'Sin instalar programas, solo abre tu navegador',
  benefitNoInstall: 'Sin instalación',
  benefitNoPayment: 'Sin pago',
  benefitNoRegister: 'Sin registro',
  benefitFree: 'Completamente gratis',

  useCasesTitle: 'Casos de uso',
  useCaseCreative: 'Diseño creativo',
  useCaseCreativeDesc: 'Pósteres, banners, composiciones',
  useCaseBusiness: 'Oficina y negocios',
  useCaseBusinessDesc: 'Presentaciones, currículums, folletos',
  useCasePhoto: 'Edición de fotos',
  useCasePhotoDesc: 'Retoque de retratos, cambio de fondo',

  uploaderTitle: 'Haz clic o arrastra para subir',
  uploaderSubtitle: 'Compatible con JPG, PNG, WebP, hasta 30MB',
  uploaderPaste: 'O presiona Ctrl+V para pegar la imagen',
  modelLabel: 'Modelo:',
  uploaderDrop: 'Suelta para subir la imagen',
  errorUnsupportedFormat:
    'Formato de imagen no compatible. Sube JPG, PNG, WebP, BMP, TIFF, SVG, AVIF o HEIC.',
  errorFileTooLarge: 'El tamaño de la imagen no puede superar los 30MB',
  errorReadFailed: 'No se pudo leer la imagen',
  errorSourceFileMissing: 'Archivo de origen no encontrado. Puede que se haya movido o eliminado.',
  sourceFileMissing: 'Imagen de origen no disponible',

  modelSelectorTitle: 'Seleccionar modelo',
  modelOutputSize: 'Tamaño de salida',
  modelSwitchHint: 'Se reprocesará automáticamente después de cambiar',
  modelResolution: 'px',

  modelGroup: {
    u2net: 'Serie U2Net',
    u2netDesc: 'Redes de segmentación clásicas, rápidas e ideales para el uso diario',
    isnet: 'Serie ISNet',
    isnetDesc: 'Modelos de alta resolución con detalles más finos',
    bria: 'Serie BRIA RMBG',
    briaDesc: 'Eliminación de fondo de grado profesional con la mejor calidad',
    ben2: 'Serie BEN2',
    ben2Desc: 'Segmentación de vanguardia con bordes suaves y detallados',
    modnet: 'Serie MODNet',
    modnetDesc: 'Matting de retratos en tiempo real, ideal para personas y selfies',
    inspyrenet: 'Serie InSPyReNet',
    inspyrenetDesc: 'Segmentación ACCV 2022 con excelente manejo de cabello y bordes translúcidos',
  },

  model: {
    u2netp: {
      desc: 'Modelo ligero, rápido, adecuado para la mayoría de los casos',
    },
    u2net: {
      desc: 'Modelo de alta precisión, mejor calidad pero procesamiento más lento',
    },
    u2net_human_seg: {
      desc: 'Especializado en segmentación de personas',
    },
    silueta: {
      desc: 'Modelo ligero de siluetas',
    },
    'isnet-general-use': {
      desc: 'Modelo de uso general de alta precisión',
    },
    'isnet-anime': {
      desc: 'Optimizado para anime e ilustraciones',
    },
    large: {
      desc: 'Modelo grande de imgly, la más alta calidad',
    },
    medium: {
      desc: 'Modelo mediano de imgly, equilibrio entre calidad y velocidad',
    },
    small: {
      desc: 'Modelo pequeño de imgly, prioriza la velocidad',
    },
    PPModnet_MobileNetV2: {
      desc: 'Segmentación ligera de retratos de PaddlePaddle',
    },
    'bria-rmbg': {
      desc: 'Modelo BRIA AI RMBG, eliminación de fondo de alta calidad para uso general',
    },
    'bria-rmbg-fp16': {
      desc: 'Versión BRIA RMBG FP16, media precisión con buena calidad y menor tamaño',
    },
    'bria-rmbg-quantized': {
      desc: 'Versión cuantizada de BRIA RMBG, el tamaño más pequeño con calidad aceptable',
    },
    'ben2-fp16': {
      desc: 'Excelente para separar detalles finos como cabello y pelaje, con una descarga más pequeña',
    },
    'ben2-fp32': {
      desc: 'Excelente para separar detalles finos como cabello y pelaje, con bordes más limpios',
    },
    modnet: {
      desc: 'Matting de retratos sin trimap, excelente con cabello semitransparente y conserva bordes naturales',
    },
    'inspyrenet-res2net50': {
      desc: 'Backbone Res2Net50 a 384px, gran retención de detalles con velocidad moderada',
    },
  },

  processingTitle: 'Procesando...',
  processingFirstTime:
    'El primer uso requiere descargar los archivos del modelo, puede tardar unos minutos',
  processingInProgress: 'Procesamiento en curso',
  processingWaitHint: 'Espera, la exportación estará disponible cuando termine el procesamiento',
  cancel: 'Cancelar procesamiento',
  cancelProcessing: 'Cancelar procesamiento',
  startProcessing: 'Iniciar procesamiento',
  reprocess: 'Reprocesar',

  exportTitle: 'Exportar imagen',
  formatPng: 'PNG',
  formatPngDesc: 'Fondo transparente, calidad sin pérdidas',
  formatJpg: 'JPG',
  formatJpgDesc: 'Fondo blanco, buena compatibilidad',
  formatWebp: 'WebP',
  formatWebpDesc: 'Menor tamaño, navegadores modernos',
  downloadImage: 'Descargar imagen',
  copyToClipboard: 'Copiar al portapapeles (PNG)',
  copied: 'Copiado al portapapeles',
  copyFailed:
    'No se pudo copiar al portapapeles, posiblemente por restricciones del navegador. Haz clic en "Descargar imagen" para guardar.',
  clipboardHint:
    '* La copia al portapapeles siempre usa formato PNG para conservar la transparencia',
  processNewImage: 'Procesar nueva imagen',

  previewTitle: 'Comparación de vista previa',
  previewOriginal: 'Original',
  previewResult: 'Resultado',
  previewDragHint: 'Arrastra el control deslizante para comparar antes y después',
  previewBackground: 'Fondo de vista previa',
  backgroundTransparent: 'Transparente',
  backgroundBlack: 'Negro',
  backgroundWhite: 'Blanco',
  backgroundCustom: 'Color personalizado',
  previewBackgroundPosition: 'Posición del control de fondo',
  previewBackgroundPositionDesc: 'Elige en qué borde se contrae el control de fondo',
  backgroundPositionTop: 'Arriba',
  backgroundPositionBottom: 'Abajo',
  backgroundPositionLeft: 'Izquierda',
  backgroundPositionRight: 'Derecha',
  backgroundImage: 'Imagen personalizada',
  backgroundImageClear: 'Quitar el fondo de la imagen',
  backgroundImageScope: 'Alcance del fondo de imagen',
  backgroundImageScopeDesc:
    'Elige si el fondo de imagen subido se aplica solo a la imagen actual o a todas las imágenes',
  backgroundImageScopeItem: 'Imagen actual',
  backgroundImageScopeGlobal: 'Todas las imágenes',
  processingHint: 'Procesando...',
  processingModelDownload: 'El primer uso requiere descargar los archivos del modelo',

  errorTitle: 'Error',

  footerText: 'Impulsado por ONNX Runtime Web • Todo el procesamiento se realiza localmente',

  settings: 'Ajustes',
  modelsPageTitle: 'Ajustes de modelos',
  checkStatus: 'Comprobar',
  checking: 'Comprobando...',
  available: 'Disponible',
  unavailable: 'No disponible',
  download: 'Descargar',
  delete: 'Eliminar',
  downloading: 'Descargando...',
  downloaded: 'Descargado',
  notDownloaded: 'No descargado',
  retry: 'Reintentar',
  modelDownloadingTitle: 'Descargando modelo',
  modelDownloadingDesc: 'El primer uso requiere descargar el archivo del modelo, espera...',
  modelDeletedReDownload: 'El modelo fue eliminado, descargando de nuevo...',
  modelDownloadFailed:
    'Error al descargar el modelo, comprueba tu conexión de red e inténtalo de nuevo',
  modelDownloadFailedTitle: 'Error de descarga',
  cancelDownload: 'Cancelar',
  saving: 'Guardando en caché...',
  defaultModel: 'Predeterminado',
  setAsDefault: 'Establecer como modelo predeterminado',

  language: 'Idioma',
  languageZh: '中文',
  languageEn: 'English',
  languageJa: '日本語',
  languageRu: 'Русский',
  languagePt: 'Português',
  languageEs: 'Español',

  darkMode: 'Modo oscuro',
  lightMode: 'Modo claro',

  settingsGeneral: 'General',
  settingsGeneralDesc: 'Administra las preferencias generales de la aplicación.',
  settingsCheckUpdates: 'Buscar actualizaciones al iniciar',
  settingsCheckUpdatesDesc:
    'Comprueba automáticamente si hay una versión más nueva en GitHub al iniciar la aplicación.',
  settingsCurrentVersion: 'Versión actual',
  updateCheckNow: 'Buscar actualizaciones',
  updateChecking: 'Comprobando…',
  updateUpToDate: 'Ya tienes la versión más reciente',
  updateAvailable: 'Nueva versión disponible',
  updateCheckFailed: 'No se pudieron buscar actualizaciones. Inténtalo de nuevo más tarde.',
  updateNoticeDesc:
    'Hay una nueva versión de la aplicación de escritorio disponible. Descárgala para obtener las últimas funciones y correcciones.',
  updateDownload: 'Descargar',
  updateDismiss: 'Descartar',
  settingsModelSettings: 'Ajustes de modelos',
  settingsAbout: 'Acerca de',
  settingsRelatedTools: 'Herramientas relacionadas',
  settingsPerformance: 'Rendimiento',
  settingsPerformanceDesc: 'Controla cuántas imágenes se procesan al mismo tiempo.',
  settingsConcurrencyDesc:
    'Valores más altos terminan los lotes más rápido, pero usan más memoria porque cada trabajo paralelo mantiene su propia copia del modelo.',
  gpuAcceleration: 'Aceleración por GPU',
  gpuAccelerationDesc:
    'Usa la GPU (WebGPU) para acelerar el procesamiento. Cambia a CPU automáticamente cuando no está disponible.',
  gpuFallbackNotice: 'La aceleración por GPU no está disponible aquí, se cambió a CPU.',
  gpuFallbackInsecure:
    'WebGPU requiere un contexto seguro: abre esta página con localhost o HTTPS.',
  gpuFallbackUnsupported: 'Este navegador no expone WebGPU.',
  cpuConcurrency: 'Concurrencia de CPU',
  gpuConcurrency: 'Concurrencia de GPU',
  settingsGpuConcurrencyDesc:
    'Medido en WebGPU: aumentar la concurrencia de GPU nunca mejoró el rendimiento, solo ponía las imágenes en cola y hacía cada una más lenta.',
  preloadModels: 'Precargar modelos',
  settingsPreloadDesc:
    'Calienta los workers inactivos cuando hay un lote en cola, para que el procesamiento empiece antes. Usa más memoria.',
  keyboardMode: 'Teclas del teclado',
  keyboardModeDesc:
    'Qué teclas mueven el eje de comparación y cambian entre resultados. Las flechas usan ↑ ↓ para cambiar de imagen y ← → para deslizar; WASD usa W S y A D.',
  relatedToolsSubtitle:
    'Aquí hay algunos de mis otros proyectos. Si te interesan las herramientas de procesamiento de imágenes, siéntete libre de probarlas.',
  toolImageDashName: 'Image Dash',
  toolImageDashDesc:
    'Búsqueda inversa de imágenes y texto - encuentra cualquier imagen rápidamente con búsqueda inversa en Google, Yandex, Bing y más',
  toolBg2xName: 'bg2x',
  toolBg2xDesc:
    'Súper resolución de imágenes con IA - herramienta gratuita que protege la privacidad y amplía imágenes hasta 4x sin pérdidas',
  toolPicNookName: 'PicNook',
  toolPicNookDesc:
    'Caja de herramientas de imágenes en el navegador - gratuita y centrada en la privacidad, incluye recorte, ajuste de color, redimensionado, marcas de agua, conversión de formatos y más, todo en local',
  toolInpaintXName: 'InpaintX',
  toolInpaintXDesc:
    'Retoque y eliminación de marcas de agua - herramienta de retoque basada en navegador para borrar marcas de agua y objetos no deseados con relleno inteligente',

  aboutTitle: 'Acerca de BGX',
  aboutDescription:
    'Una herramienta gratuita de eliminación de fondo impulsada por IA y centrada en la privacidad. Todo el procesamiento ocurre localmente en tu navegador.',
  aboutGithub: 'Repositorio de GitHub',
  aboutVersion: 'Versión',
  aboutLicense: 'Licencia',
  aboutTechStack: 'Tecnologías',
  aboutAuthor: 'Autor',
  aboutAuthorName: 'isixe',
  aboutClose: 'Cerrar ajustes',

  selectAll: 'Seleccionar todo',
  back: 'Atrás',
  previousImage: 'Imagen anterior',
  nextImage: 'Imagen siguiente',
  batchEmpty: 'Aún no hay imágenes',
  batchProgress: 'Progreso',
  batchProgressFailed: 'fallidas',
  batchConcurrency: 'En paralelo',
  batchStatusCompleted: 'Hecho',
  batchStatusFailed: 'Error',
  batchStatusPending: 'Pendiente',
  batchStatusCancelled: 'Cancelado',
  batchExport: 'Exportar',
  batchExportAll: 'Exportar todo',
  batchExportSelected: 'Exportar selección',
  batchExportZip: 'Exportar como ZIP',
  batchExportSaveDialogTitle: 'Selecciona una carpeta para guardar las imágenes',
  batchExportZipSaveDialogTitle: 'Selecciona dónde guardar el archivo ZIP',
  batchExportSaveFailed: 'No se pudieron guardar las imágenes. Inténtalo de nuevo.',
  batchExportSaveSuccess: 'Imágenes guardadas correctamente.',
  batchExportZipSuccess: 'ZIP exportado correctamente.',
  batchExportSelectedZip: 'Exportar selección como ZIP',
  batchExportAllZip: 'Exportar todo como ZIP',
  batchExportZipping: 'Comprimiendo',
  batchExportConfirmTitle: 'Confirmar exportación',
  batchExportConfirmMessage:
    'Hay {remaining} imagen(es) sin terminar en la lista. ¿Exportar solo las {completed} imagen(es) terminadas?',
  batchExportConfirmOk: 'Exportar',
  batchExportConfirmCancel: 'Cancelar',

  desktopApp: 'Aplicación de escritorio',

  downloadPage: {
    documentTitle: 'BGX - Descargar aplicación de escritorio',
    title: 'BGX para escritorio',
    subtitle:
      'La aplicación de escritorio completa con eliminación de fondo sin conexión, impulsada por el mismo motor de IA que la versión web.',
    versionLabel: 'Última versión',
    recommended: 'Compatible con tu sistema',
    loading: 'Cargando la última versión…',
    loadFailed:
      'No se pudo cargar la información de la versión. Comprueba tu red e inténtalo de nuevo.',
    retry: 'Reintentar',
    windows: 'Windows',
    macOS: 'macOS',
    linux: 'Linux',
    kindWinInstaller: 'Instalador (x64)',
    kindWinPortable: 'Ejecutable portátil',
    kindMacDmg: 'Imagen de disco (DMG)',
    kindMacZip: 'Archivo (ZIP)',
    kindLinuxAppImage: 'AppImage',
    kindLinuxDeb: 'Paquete Debian (.deb)',
    download: 'Descargar',
    noAssets: 'No hay archivos descargables para esta plataforma en la última versión.',
    footerNote: 'Los archivos se descargan directamente del último GitHub Release.',
    backToWeb: 'Abrir la versión web',
    featureOffline: 'Funciona totalmente sin conexión una vez instalado',
    featureBatch: 'Procesamiento por lotes con los mismos modelos de IA',
    featureFree: 'Gratuito y de código abierto, sin necesidad de cuenta',
  },
} as const;

export type TranslationKey = keyof typeof translations;
