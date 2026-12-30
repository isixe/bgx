export const translations = {
  appName: 'BGX',
  appSubtitle: 'Удаление фона',
  pageTitle: 'BGX - Удаление фона',
  privacyBadge: 'Локальная обработка, защита конфиденциальности',

  heroBadge: 'Полностью бесплатно, без регистрации',
  heroTitle: 'Удаление фона с помощью ИИ',
  heroDescription:
    'Передовые модели ИИ автоматически распознают и удаляют фон изображения. Подходит для портретов, товаров, карточек для маркетплейсов и не только',

  featuresTitle: 'Возможности',
  featurePrivacy: 'Конфиденциальность',
  featurePrivacyDesc: 'Вся обработка выполняется локально, изображения не загружаются на серверы',
  featureSpeed: 'Высокая скорость',
  featureSpeedDesc: 'На базе WebAssembly и ускорения GPU — быстрый результат',
  featureFormats: 'Поддержка форматов',
  featureFormatsDesc: 'Поддерживаются JPG, PNG, WebP, BMP, TIFF и другие популярные форматы',
  featureExport: 'Гибкий экспорт',
  featureExportDesc: 'Экспорт в форматы PNG, JPG и WebP',

  benefitsTitle: 'Поддерживается пакетная обработка',
  benefitsSubtitle: 'Без установки программ — просто откройте браузер',
  benefitNoInstall: 'Без установки',
  benefitNoPayment: 'Без оплаты',
  benefitNoRegister: 'Без регистрации',
  benefitFree: 'Полностью бесплатно',

  useCasesTitle: 'Сценарии использования',
  useCaseCreative: 'Креативный дизайн',
  useCaseCreativeDesc: 'Постеры, баннеры, коллажи',
  useCaseBusiness: 'Офис и бизнес',
  useCaseBusinessDesc: 'Презентации, резюме, буклеты',
  useCasePhoto: 'Обработка фото',
  useCasePhotoDesc: 'Ретушь портретов, замена фона',

  uploaderTitle: 'Нажмите или перетащите для загрузки',
  uploaderSubtitle: 'Поддерживаются JPG, PNG, WebP, до 30 МБ',
  uploaderPaste: 'Или нажмите Ctrl+V, чтобы вставить изображение',
  modelLabel: 'Модель:',
  uploaderDrop: 'Отпустите, чтобы загрузить изображение',
  errorUnsupportedFormat:
    'Неподдерживаемый формат изображения. Загрузите JPG, PNG, WebP, BMP, TIFF, SVG, AVIF или HEIC.',
  errorFileTooLarge: 'Размер изображения не может превышать 30 МБ',
  errorReadFailed: 'Не удалось прочитать изображение',
  errorSourceFileMissing: 'Исходный файл не найден. Возможно, он был перемещён или удалён.',
  sourceFileMissing: 'Исходное изображение недоступно',

  modelSelectorTitle: 'Выбор модели',
  modelOutputSize: 'Размер вывода',
  modelSwitchHint: 'После переключения обработка перезапустится автоматически',
  modelResolution: 'px',

  modelGroup: {
    u2net: 'Серия U2Net',
    u2netDesc: 'Классические сегментационные сети, быстрые и подходят для повседневных задач',
    isnet: 'Серия ISNet',
    isnetDesc: 'Модели высокого разрешения с более точными деталями',
    bria: 'Серия BRIA RMBG',
    briaDesc: 'Профессиональное удаление фона с лучшим качеством',
    ben2: 'Серия BEN2',
    ben2Desc: 'Современная сегментация с гладкими, детализированными краями',
    modnet: 'Серия MODNet',
    modnetDesc: 'Маттинг портретов в реальном времени, лучше всего для людей и селфи',
    inspyrenet: 'Серия InSPyReNet',
    inspyrenetDesc: 'Сегментация ACCV 2022 с отличной обработкой волос и полупрозрачных краёв',
  },

  model: {
    u2netp: {
      desc: 'Лёгкая модель, высокая скорость, подходит для большинства сценариев',
    },
    u2net: {
      desc: 'Высокоточная модель, лучше качество, но медленнее обработка',
    },
    u2net_human_seg: {
      desc: 'Специализирована для сегментации людей',
    },
    silueta: {
      desc: 'Лёгкая силуэтная модель',
    },
    'isnet-general-use': {
      desc: 'Высокоточная универсальная модель',
    },
    'isnet-anime': {
      desc: 'Оптимизирована для аниме и иллюстраций',
    },
    large: {
      desc: 'Большая модель imgly, максимальное качество',
    },
    medium: {
      desc: 'Средняя модель imgly, баланс качества и скорости',
    },
    small: {
      desc: 'Малая модель imgly, приоритет скорости',
    },
    PPModnet_MobileNetV2: {
      desc: 'Лёгкая сегментация портретов PaddlePaddle',
    },
    'bria-rmbg': {
      desc: 'Модель BRIA AI RMBG, качественное удаление фона для общего использования',
    },
    'bria-rmbg-fp16': {
      desc: 'Версия BRIA RMBG FP16, половинная точность: хорошее качество и меньший размер',
    },
    'bria-rmbg-quantized': {
      desc: 'Квантованная версия BRIA RMBG, минимальный размер с приемлемым качеством',
    },
    'ben2-fp16': {
      desc: 'Отлично отделяет мелкие детали вроде волос и шерсти, меньше размер загрузки',
    },
    'ben2-fp32': {
      desc: 'Отлично отделяет мелкие детали вроде волос и шерсти, более чистые края',
    },
    modnet: {
      desc: 'Маттинг портретов без trimap, отлично справляется с полупрозрачными волосами и сохраняет естественные края',
    },
    'inspyrenet-res2net50': {
      desc: 'Бэкбон Res2Net50 на 384px, сильное сохранение деталей при умеренной скорости',
    },
  },

  processingTitle: 'Обработка...',
  processingFirstTime:
    'При первом использовании требуется загрузка файлов моделей, это может занять несколько минут',
  processingInProgress: 'Идёт обработка',
  processingWaitHint: 'Пожалуйста, подождите, экспорт будет доступен после завершения обработки',
  cancel: 'Отменить обработку',
  cancelProcessing: 'Отменить обработку',
  startProcessing: 'Начать обработку',
  reprocess: 'Обработать заново',

  exportTitle: 'Экспорт изображения',
  formatPng: 'PNG',
  formatPngDesc: 'Прозрачный фон, качество без потерь',
  formatJpg: 'JPG',
  formatJpgDesc: 'Белый фон, хорошая совместимость',
  formatWebp: 'WebP',
  formatWebpDesc: 'Меньший размер, современные браузеры',
  downloadImage: 'Скачать изображение',
  copyToClipboard: 'Копировать в буфер обмена (PNG)',
  copied: 'Скопировано в буфер обмена',
  copyFailed:
    'Не удалось скопировать в буфер обмена, возможно, из-за ограничений браузера. Нажмите «Скачать изображение», чтобы сохранить.',
  clipboardHint:
    '* Копирование в буфер обмена всегда выполняется в формате PNG для сохранения прозрачности',
  processNewImage: 'Обработать новое изображение',

  previewTitle: 'Сравнение предпросмотра',
  previewOriginal: 'Оригинал',
  previewResult: 'Результат',
  previewDragHint: 'Перетащите ползунок, чтобы сравнить до и после',
  previewBackground: 'Фон предпросмотра',
  backgroundTransparent: 'Прозрачный',
  backgroundBlack: 'Чёрный',
  backgroundWhite: 'Белый',
  backgroundCustom: 'Свой цвет',
  previewBackgroundPosition: 'Положение элемента управления фоном',
  previewBackgroundPositionDesc: 'Выберите край, к которому сворачивается элемент управления фоном',
  backgroundPositionTop: 'Сверху',
  backgroundPositionBottom: 'Снизу',
  backgroundPositionLeft: 'Слева',
  backgroundPositionRight: 'Справа',
  backgroundImage: 'Своё изображение',
  backgroundImageClear: 'Убрать фон изображения',
  backgroundImageScope: 'Область действия фона-картинки',
  backgroundImageScopeDesc:
    'Выберите, применяется ли загруженный фон-картинка только к текущему изображению или ко всем изображениям',
  backgroundImageScopeItem: 'Текущее изображение',
  backgroundImageScopeGlobal: 'Все изображения',
  processingHint: 'Обработка...',
  processingModelDownload: 'При первом использовании требуется загрузка файлов модели',

  errorTitle: 'Ошибка',

  footerText: 'Работает на ONNX Runtime Web • Вся обработка выполняется локально',

  settings: 'Настройки',
  modelsPageTitle: 'Настройки моделей',
  checkStatus: 'Проверить',
  checking: 'Проверка...',
  available: 'Доступна',
  unavailable: 'Недоступна',
  download: 'Скачать',
  delete: 'Удалить',
  downloading: 'Загрузка...',
  downloaded: 'Загружена',
  notDownloaded: 'Не загружена',
  retry: 'Повторить',
  modelDownloadingTitle: 'Загрузка модели',
  modelDownloadingDesc:
    'При первом использовании нужно загрузить файл модели, пожалуйста, подождите...',
  modelDeletedReDownload: 'Модель была удалена, выполняется повторная загрузка...',
  modelDownloadFailed:
    'Не удалось загрузить модель, проверьте сетевое подключение и попробуйте снова',
  modelDownloadFailedTitle: 'Ошибка загрузки',
  cancelDownload: 'Отмена',
  saving: 'Кэширование...',
  defaultModel: 'По умолчанию',
  setAsDefault: 'Установить как модель по умолчанию',

  language: 'Язык',
  languageZh: '中文',
  languageEn: 'English',
  languageJa: '日本語',
  languageRu: 'Русский',
  languagePt: 'Português',
  languageEs: 'Español',

  darkMode: 'Тёмная тема',
  lightMode: 'Светлая тема',

  settingsGeneral: 'Общие',
  settingsGeneralDesc: 'Управление общими настройками приложения.',
  settingsCheckUpdates: 'Проверять обновления при запуске',
  settingsCheckUpdatesDesc:
    'Автоматически проверять новую версию на GitHub при запуске приложения.',
  settingsCurrentVersion: 'Текущая версия',
  updateCheckNow: 'Проверить обновления',
  updateChecking: 'Проверка…',
  updateUpToDate: 'У вас последняя версия',
  updateAvailable: 'Доступна новая версия',
  updateCheckFailed: 'Не удалось проверить обновления. Попробуйте позже.',
  updateNoticeDesc:
    'Доступна новая версия десктоп-приложения. Скачайте её, чтобы получить новейшие функции и исправления.',
  updateDownload: 'Скачать',
  updateDismiss: 'Скрыть',
  settingsModelSettings: 'Настройки моделей',
  settingsAbout: 'О программе',
  settingsRelatedTools: 'Другие инструменты',
  settingsPerformance: 'Производительность',
  settingsPerformanceDesc: 'Управление количеством изображений, обрабатываемых одновременно.',
  settingsConcurrencyDesc:
    'Большие значения ускоряют пакетную обработку, но используют больше памяти, так как каждый параллельный процесс хранит собственную копию модели.',
  gpuAcceleration: 'Ускорение GPU',
  gpuAccelerationDesc:
    'Использовать GPU (WebGPU) для ускорения обработки. При недоступности автоматически используется CPU.',
  gpuFallbackNotice: 'Ускорение GPU здесь недоступно, выполнено переключение на CPU.',
  gpuFallbackInsecure:
    'WebGPU требует защищённый контекст: откройте эту страницу через localhost или HTTPS.',
  gpuFallbackUnsupported: 'Этот браузер не поддерживает WebGPU.',
  cpuConcurrency: 'Параллелизм CPU',
  gpuConcurrency: 'Параллелизм GPU',
  settingsGpuConcurrencyDesc:
    'Замеры на WebGPU: увеличение параллелизма GPU не повышало пропускную способность, а лишь выстраивало изображения в очередь и замедляло каждое из них.',
  preloadModels: 'Предзагрузка моделей',
  settingsPreloadDesc:
    'Прогревать простаивающие воркеры при появлении очереди, чтобы обработка начиналась быстрее. Использует больше памяти.',
  keyboardMode: 'Клавиши управления',
  keyboardModeDesc:
    'Какими клавишами двигать ось сравнения и переключать результаты. Стрелки: ↑ ↓ — смена изображения, ← → — перемещение оси; WASD: W S и A D.',
  relatedToolsSubtitle:
    'Вот некоторые из моих других проектов. Если вам интересны инструменты для работы с изображениями, добро пожаловать.',
  toolImageDashName: 'Image Dash',
  toolImageDashDesc:
    'Обратный поиск изображений и текста - быстрый поиск любых изображений через Google, Yandex, Bing и другие платформы',
  toolBg2xName: 'bg2x',
  toolBg2xDesc:
    'Суперразрешение изображений на базе ИИ - бесплатный инструмент с защитой конфиденциальности, увеличивает изображения до 4x без потерь',
  toolPicNookName: 'PicNook',
  toolPicNookDesc:
    'Набор инструментов для изображений в браузере - бесплатный, с приоритетом приватности: обрезка, цветокоррекция, изменение размера, водяные знаки, конвертация форматов и другое, всё локально',
  toolInpaintXName: 'InpaintX',
  toolInpaintXDesc:
    'Реставрация изображений и удаление водяных знаков - браузерный инструмент ретуши: закрасьте водяной знак или лишний объект, и он будет умно заполнен',

  aboutTitle: 'О BGX',
  aboutDescription:
    'Бесплатный инструмент удаления фона на базе ИИ с защитой конфиденциальности. Вся обработка выполняется локально в вашем браузере.',
  aboutGithub: 'Репозиторий GitHub',
  aboutVersion: 'Версия',
  aboutLicense: 'Лицензия',
  aboutTechStack: 'Технологии',
  aboutAuthor: 'Автор',
  aboutAuthorName: 'isixe',
  aboutClose: 'Закрыть настройки',

  selectAll: 'Выбрать все',
  back: 'Назад',
  previousImage: 'Предыдущее изображение',
  nextImage: 'Следующее изображение',
  batchEmpty: 'Пока нет изображений',
  batchProgress: 'Прогресс',
  batchProgressFailed: 'с ошибками',
  batchConcurrency: 'Параллельно',
  batchStatusCompleted: 'Готово',
  batchStatusFailed: 'Ошибка',
  batchStatusPending: 'Ожидает',
  batchStatusCancelled: 'Отменено',
  batchExport: 'Экспорт',
  batchExportAll: 'Экспортировать все',
  batchExportSelected: 'Экспортировать выбранные',
  batchExportZip: 'Экспорт в ZIP',
  batchExportSaveDialogTitle: 'Выберите папку для сохранения изображений',
  batchExportZipSaveDialogTitle: 'Выберите, куда сохранить ZIP-файл',
  batchExportSaveFailed: 'Не удалось сохранить изображения. Попробуйте снова.',
  batchExportSaveSuccess: 'Изображения успешно сохранены.',
  batchExportZipSuccess: 'ZIP успешно экспортирован.',
  batchExportSelectedZip: 'Экспортировать выбранные в ZIP',
  batchExportAllZip: 'Экспортировать все в ZIP',
  batchExportZipping: 'Упаковка',
  batchExportConfirmTitle: 'Подтвердите экспорт',
  batchExportConfirmMessage:
    'В списке есть {remaining} незавершённых изображений. Экспортировать только {completed} готовых?',
  batchExportConfirmOk: 'Экспортировать',
  batchExportConfirmCancel: 'Отмена',

  desktopApp: 'Десктоп-приложение',

  downloadPage: {
    documentTitle: 'BGX - Скачать десктоп-приложение',
    title: 'BGX для десктопа',
    subtitle:
      'Полноценное десктоп-приложение с офлайн-удалением фона на том же ИИ-движке, что и веб-версия.',
    versionLabel: 'Последний релиз',
    recommended: 'Подходит вашей системе',
    loading: 'Загрузка последнего релиза…',
    loadFailed: 'Не удалось загрузить информацию о релизе. Проверьте сеть и попробуйте снова.',
    retry: 'Повторить',
    windows: 'Windows',
    macOS: 'macOS',
    linux: 'Linux',
    kindWinInstaller: 'Установщик (x64)',
    kindWinPortable: 'Портативная версия',
    kindMacDmg: 'Образ диска (DMG)',
    kindMacZip: 'Архив (ZIP)',
    kindLinuxAppImage: 'AppImage',
    kindLinuxDeb: 'Пакет Debian (.deb)',
    download: 'Скачать',
    noAssets: 'В последнем релизе нет файлов для этой платформы.',
    footerNote: 'Файлы скачиваются напрямую из последнего GitHub Release.',
    backToWeb: 'Открыть веб-версию',
    featureOffline: 'Полностью работает офлайн после установки',
    featureBatch: 'Пакетная обработка с теми же ИИ-моделями',
    featureFree: 'Бесплатно, с открытым кодом, без аккаунта',
  },
} as const;

export type TranslationKey = keyof typeof translations;
