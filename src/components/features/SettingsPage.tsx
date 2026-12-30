import { useAppStore } from '../../stores/appStore';
import { useTranslation } from '../../lib/i18n';
import { ModelsPage } from './ModelsPage';
import { checkForAppUpdate, isDesktopApp, DOWNLOAD_URL } from '../../lib/appUpdate';
import pkg from '../../../package.json';
import { Select } from '../ui/Select';
import { GPU_CONCURRENCY, getBatchConcurrencyOptions } from '../../utils/concurrency';
import type {
  KeyboardMode,
  PreviewBackgroundImageScope,
  PreviewBackgroundPosition,
} from '../../types/app';

// Keep the "checking…" indicator visible for at least this long so an instant
// network response does not cause a distracting flash.
const MIN_CHECKING_MS = 2500;

const KEYBOARD_MODE_OPTIONS: { value: KeyboardMode; label: string }[] = [
  { value: 'arrows', label: '↑ ↓ ← →' },
  { value: 'wasd', label: 'W A S D' },
];

const PREVIEW_BACKGROUND_POSITION_OPTIONS: {
  value: PreviewBackgroundPosition;
  labelKey: string;
}[] = [
  { value: 'top', labelKey: 'backgroundPositionTop' },
  { value: 'bottom', labelKey: 'backgroundPositionBottom' },
  { value: 'left', labelKey: 'backgroundPositionLeft' },
  { value: 'right', labelKey: 'backgroundPositionRight' },
];

const PREVIEW_BACKGROUND_IMAGE_SCOPE_OPTIONS: {
  value: PreviewBackgroundImageScope;
  labelKey: string;
}[] = [
  { value: 'item', labelKey: 'backgroundImageScopeItem' },
  { value: 'global', labelKey: 'backgroundImageScopeGlobal' },
];

export function SettingsPage() {
  const { t } = useTranslation();
  const {
    settingsTab,
    setSettingsTab,
    setCurrentPage,
    isDarkMode,
    checkUpdatesOnStartup,
    setCheckUpdatesOnStartup,
    updateCheckState,
    setUpdateCheckState,
    latestVersion,
    setLatestVersion,
    batchConcurrency,
    setBatchConcurrency,
    preloadEnabled,
    setPreloadEnabled,
    keyboardMode,
    setKeyboardMode,
    previewBackgroundPosition,
    setPreviewBackgroundPosition,
    previewBackgroundImageScope,
    setPreviewBackgroundImageScope,
  } = useAppStore();

  const cardClasses = `rounded-xl border p-4 ${
    isDarkMode ? 'border-slate-700 bg-slate-800' : 'border-slate-200 bg-white'
  }`;

  const concurrencyOptions = getBatchConcurrencyOptions().map((value) => ({
    value,
    label: String(value),
  }));

  const previewBackgroundPositionOptions = PREVIEW_BACKGROUND_POSITION_OPTIONS.map((option) => ({
    value: option.value,
    label: t(option.labelKey),
  }));

  const previewBackgroundImageScopeOptions = PREVIEW_BACKGROUND_IMAGE_SCOPE_OPTIONS.map(
    (option) => ({
      value: option.value,
      label: t(option.labelKey),
    }),
  );

  const updateStatusText =
    updateCheckState === 'checking'
      ? t('updateChecking')
      : updateCheckState === 'available'
        ? latestVersion
          ? `${t('updateAvailable')} v${latestVersion}`
          : t('updateAvailable')
        : updateCheckState === 'up-to-date'
          ? t('updateUpToDate')
          : updateCheckState === 'error'
            ? t('updateCheckFailed')
            : '';

  const updateStatusColor =
    updateCheckState === 'error'
      ? isDarkMode
        ? 'text-red-400'
        : 'text-red-600'
      : updateCheckState === 'available'
        ? isDarkMode
          ? 'text-indigo-400'
          : 'text-indigo-600'
        : updateCheckState === 'up-to-date'
          ? isDarkMode
            ? 'text-emerald-400'
            : 'text-emerald-600'
          : isDarkMode
            ? 'text-slate-400'
            : 'text-slate-500';

  const handleManualCheck = async () => {
    if (updateCheckState === 'checking') return;
    setUpdateCheckState('checking');
    const [result] = await Promise.all([
      checkForAppUpdate(),
      new Promise((resolve) => setTimeout(resolve, MIN_CHECKING_MS)),
    ]);
    setUpdateCheckState(result.state);
    setLatestVersion(result.state === 'available' ? result.latestVersion : null);
  };

  const tabs = [
    {
      id: 'general' as const,
      label: t('settingsGeneral'),
      icon: (
        <svg
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
          />
        </svg>
      ),
    },
    {
      id: 'performance' as const,
      label: t('settingsPerformance'),
      icon: (
        <svg
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      id: 'models' as const,
      label: t('settingsModelSettings'),
      icon: (
        <svg
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
          />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      id: 'relatedTools' as const,
      label: t('settingsRelatedTools'),
      icon: (
        <svg
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
          />
        </svg>
      ),
    },
    {
      id: 'about' as const,
      label: t('settingsAbout'),
      icon: (
        <svg
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={2}
        >
          <circle cx="12" cy="12" r="10" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 16v-4" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8h.01" />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex h-full overflow-hidden flex-col [@media(min-width:900px)]:flex-row">
      {/* Mobile: header + horizontal tab bar */}
      <div className="[@media(min-width:900px)]:hidden flex flex-col flex-shrink-0 border-b">
        <div
          className={`flex items-center justify-between px-4 h-12 border-b ${
            isDarkMode ? 'border-slate-700 bg-slate-800' : 'border-slate-200 bg-white'
          }`}
        >
          <h2
            className={`text-sm font-semibold uppercase tracking-wider ${
              isDarkMode ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            {t('settings')}
          </h2>
          <button
            onClick={() => setCurrentPage('main')}
            className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
              isDarkMode
                ? 'text-slate-400 hover:bg-slate-700 hover:text-slate-200'
                : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600'
            }`}
            title={t('aboutClose')}
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div
          className={`flex overflow-x-auto gap-1 px-3 py-2 ${isDarkMode ? 'bg-slate-800' : 'bg-white'}`}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSettingsTab(tab.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                settingsTab === tab.id
                  ? isDarkMode
                    ? 'bg-indigo-900/40 text-indigo-300'
                    : 'bg-indigo-50 text-indigo-700'
                  : isDarkMode
                    ? 'text-slate-300 hover:bg-slate-700/60 hover:text-slate-100'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Desktop: sidebar */}
      <aside
        className={`hidden [@media(min-width:900px)]:flex w-52 flex-shrink-0 border-r flex-col ${
          isDarkMode ? 'border-slate-700 bg-slate-800' : 'border-slate-200 bg-white'
        }`}
      >
        <div
          className={`flex items-center justify-between px-4 h-14 border-b ${
            isDarkMode ? 'border-slate-700' : 'border-slate-200'
          }`}
        >
          <h2
            className={`text-sm font-semibold uppercase tracking-wider ${
              isDarkMode ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            {t('settings')}
          </h2>
          <button
            onClick={() => setCurrentPage('main')}
            className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
              isDarkMode
                ? 'text-slate-400 hover:bg-slate-700 hover:text-slate-200'
                : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600'
            }`}
            title={t('aboutClose')}
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex-1 p-2 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSettingsTab(tab.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                settingsTab === tab.id
                  ? isDarkMode
                    ? 'bg-indigo-900/40 text-indigo-300'
                    : 'bg-indigo-50 text-indigo-700'
                  : isDarkMode
                    ? 'text-slate-300 hover:bg-slate-700/60 hover:text-slate-100'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      <div className={`flex-1 flex flex-col ${isDarkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto">
            {settingsTab === 'general' && (
              <div className="px-6 py-5">
                <div className="space-y-6">
                  <div>
                    <h2
                      className={`text-lg font-semibold ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}
                    >
                      {t('settingsGeneral')}
                    </h2>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}
                    >
                      {t('settingsGeneralDesc')}
                    </p>
                  </div>

                  <div className="grid gap-4">
                    {isDesktopApp() && (
                      <div className={`flex items-center justify-between gap-4 ${cardClasses}`}>
                        <div className="min-w-0">
                          <p
                            className={`text-sm font-medium ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
                          >
                            {t('settingsCheckUpdates')}
                          </p>
                          <p
                            className={`text-sm mt-0.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}
                          >
                            {t('settingsCheckUpdatesDesc')}
                          </p>
                        </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={checkUpdatesOnStartup}
                          aria-label={t('settingsCheckUpdates')}
                          onClick={() => setCheckUpdatesOnStartup(!checkUpdatesOnStartup)}
                          className={`relative inline-flex h-6 w-11 flex-shrink-0 items-center rounded-full transition-colors ${
                            checkUpdatesOnStartup
                              ? 'bg-indigo-600'
                              : isDarkMode
                                ? 'bg-slate-600'
                                : 'bg-slate-300'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                              checkUpdatesOnStartup ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>
                    )}
                    <div className={`flex items-center justify-between gap-4 ${cardClasses}`}>
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-medium ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
                        >
                          {t('keyboardMode')}
                        </p>
                        <p
                          className={`text-sm mt-0.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}
                        >
                          {t('keyboardModeDesc')}
                        </p>
                      </div>
                      <div
                        className={`flex flex-shrink-0 items-center gap-1 rounded-lg p-0.5 ${
                          isDarkMode ? 'bg-slate-700' : 'bg-slate-100'
                        }`}
                      >
                        {KEYBOARD_MODE_OPTIONS.map((option) => {
                          const isActive = keyboardMode === option.value;
                          return (
                            <button
                              key={option.value}
                              type="button"
                              aria-pressed={isActive}
                              onClick={() => setKeyboardMode(option.value)}
                              className={`rounded-md px-2 py-0.5 text-xs transition-colors ${
                                isActive
                                  ? 'bg-indigo-600 text-white'
                                  : isDarkMode
                                    ? 'text-slate-300 hover:text-white'
                                    : 'text-slate-600 hover:text-slate-900'
                              }`}
                            >
                              {option.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <div className={`flex items-center justify-between gap-4 ${cardClasses}`}>
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-medium ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
                        >
                          {t('previewBackgroundPosition')}
                        </p>
                        <p
                          className={`text-sm mt-0.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}
                        >
                          {t('previewBackgroundPositionDesc')}
                        </p>
                      </div>
                      <Select
                        value={previewBackgroundPosition}
                        options={previewBackgroundPositionOptions}
                        onChange={setPreviewBackgroundPosition}
                        isDarkMode={isDarkMode}
                        ariaLabel={t('previewBackgroundPosition')}
                        title={t('previewBackgroundPosition')}
                        className="min-w-[92px] justify-between !p-[5px]"
                      />
                    </div>
                    <div className={`flex items-center justify-between gap-4 ${cardClasses}`}>
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-medium ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
                        >
                          {t('backgroundImageScope')}
                        </p>
                        <p
                          className={`text-sm mt-0.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}
                        >
                          {t('backgroundImageScopeDesc')}
                        </p>
                      </div>
                      <Select
                        value={previewBackgroundImageScope}
                        options={previewBackgroundImageScopeOptions}
                        onChange={setPreviewBackgroundImageScope}
                        isDarkMode={isDarkMode}
                        ariaLabel={t('backgroundImageScope')}
                        title={t('backgroundImageScope')}
                        className="min-w-[92px] justify-between !p-[5px]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {settingsTab === 'performance' && (
              <div className="px-6 py-5">
                <div className="space-y-6">
                  <div>
                    <h2
                      className={`text-lg font-semibold ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}
                    >
                      {t('settingsPerformance')}
                    </h2>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}
                    >
                      {t('settingsPerformanceDesc')}
                    </p>
                  </div>

                  <div className="grid gap-4">
                    <div className={`flex items-center justify-between gap-4 ${cardClasses}`}>
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-medium ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
                        >
                          {t('cpuConcurrency')}
                        </p>
                        <p
                          className={`text-sm mt-0.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}
                        >
                          {t('settingsConcurrencyDesc')}
                        </p>
                      </div>
                      <Select
                        value={batchConcurrency}
                        options={concurrencyOptions}
                        onChange={setBatchConcurrency}
                        isDarkMode={isDarkMode}
                        ariaLabel={t('cpuConcurrency')}
                        title={t('cpuConcurrency')}
                        className="!p-[5px]"
                      />
                    </div>
                    <div className={`flex items-center justify-between gap-4 ${cardClasses}`}>
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-medium ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
                        >
                          {t('gpuConcurrency')}
                        </p>
                        <p
                          className={`text-sm mt-0.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}
                        >
                          {t('settingsGpuConcurrencyDesc')}
                        </p>
                      </div>
                      <Select
                        value={GPU_CONCURRENCY}
                        options={[{ value: GPU_CONCURRENCY, label: String(GPU_CONCURRENCY) }]}
                        isDarkMode={isDarkMode}
                        readOnly
                        ariaLabel={t('gpuConcurrency')}
                        title={t('gpuConcurrency')}
                        className="!p-[5px]"
                      />
                    </div>
                    <div className={`flex items-center justify-between gap-4 ${cardClasses}`}>
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-medium ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
                        >
                          {t('preloadModels')}
                        </p>
                        <p
                          className={`text-sm mt-0.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}
                        >
                          {t('settingsPreloadDesc')}
                        </p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={preloadEnabled}
                        aria-label={t('preloadModels')}
                        onClick={() => setPreloadEnabled(!preloadEnabled)}
                        className={`relative inline-flex h-6 w-11 flex-shrink-0 items-center rounded-full transition-colors ${
                          preloadEnabled
                            ? 'bg-indigo-600'
                            : isDarkMode
                              ? 'bg-slate-600'
                              : 'bg-slate-300'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                            preloadEnabled ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {settingsTab === 'models' && (
              <div className="px-6 py-5">
                <ModelsPage hideHeader />
              </div>
            )}

            {settingsTab === 'about' && (
              <div className="px-6 py-5 flex flex-col min-h-0 flex-1">
                <div className="space-y-6 overflow-y-auto flex-1 min-h-0">
                  <div className="space-y-6">
                    <div>
                      <h2
                        className={`text-lg font-semibold ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}
                      >
                        {t('aboutTitle')}
                      </h2>
                      <p
                        className={`mt-2 text-sm leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}
                      >
                        {t('aboutDescription')}
                      </p>
                    </div>

                    <div className="grid gap-4">
                      <a
                        href="https://github.com/isixe/bgx"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-4 rounded-xl border p-4 transition-all hover:shadow-md ${
                          isDarkMode
                            ? 'border-slate-700 bg-slate-800 hover:border-slate-600'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                            isDarkMode ? 'bg-slate-700' : 'bg-slate-100'
                          }`}
                        >
                          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                          </svg>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p
                            className={`text-sm font-medium ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
                          >
                            {t('aboutGithub')}
                          </p>
                          <p
                            className={`text-sm mt-0.5 truncate ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}
                          >
                            github.com/isixe/bgx
                          </p>
                        </div>
                        <svg
                          className={`h-4 w-4 flex-shrink-0 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                      </a>

                      <a
                        href="https://github.com/isixe"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-4 rounded-xl border p-4 transition-all hover:shadow-md ${
                          isDarkMode
                            ? 'border-slate-700 bg-slate-800 hover:border-slate-600'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                            isDarkMode ? 'bg-slate-700' : 'bg-slate-100'
                          }`}
                        >
                          <svg
                            className="h-5 w-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                            />
                          </svg>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p
                            className={`text-sm font-medium ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
                          >
                            {t('aboutAuthor')}
                          </p>
                          <p
                            className={`text-sm mt-0.5 truncate ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}
                          >
                            {t('aboutAuthorName')}
                          </p>
                        </div>
                        <svg
                          className={`h-4 w-4 flex-shrink-0 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                      </a>

                      {isDesktopApp() ? (
                        <div className={`flex items-center justify-between gap-4 ${cardClasses}`}>
                          <div className="flex min-w-0 items-center gap-4">
                            <div
                              className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg ${
                                isDarkMode ? 'bg-slate-700' : 'bg-slate-100'
                              }`}
                            >
                              <svg
                                className="h-5 w-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                                />
                              </svg>
                            </div>
                            <div className="min-w-0">
                              <p
                                className={`text-sm font-medium ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
                              >
                                {t('settingsCurrentVersion')}
                              </p>
                              <p
                                className={`text-sm mt-0.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}
                              >
                                {pkg.version}
                              </p>
                              {updateStatusText &&
                                (updateCheckState === 'available' ? (
                                  <a
                                    href={DOWNLOAD_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`mt-1 inline-flex items-center gap-1 text-sm transition-colors ${updateStatusColor} ${
                                      isDarkMode ? 'hover:text-indigo-300' : 'hover:text-indigo-700'
                                    }`}
                                  >
                                    <svg
                                      className="h-3.5 w-3.5 flex-shrink-0"
                                      fill="none"
                                      stroke="currentColor"
                                      viewBox="0 0 24 24"
                                      strokeWidth={2}
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 4v12m0 0l-4-4m4 4l4-4"
                                      />
                                    </svg>
                                    <span>{updateStatusText}</span>
                                  </a>
                                ) : (
                                  <p className={`text-sm mt-1 ${updateStatusColor}`}>
                                    {updateStatusText}
                                  </p>
                                ))}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={handleManualCheck}
                            disabled={updateCheckState === 'checking'}
                            className={`flex flex-shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
                              isDarkMode
                                ? 'bg-slate-700 text-slate-200 hover:bg-slate-600'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                            }`}
                          >
                            <svg
                              className={`h-4 w-4 ${updateCheckState === 'checking' ? 'animate-spin' : ''}`}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              strokeWidth={2}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                              />
                            </svg>
                            <span>
                              {updateCheckState === 'checking'
                                ? t('updateChecking')
                                : t('updateCheckNow')}
                            </span>
                          </button>
                        </div>
                      ) : (
                        <div className={`flex items-center gap-4 ${cardClasses}`}>
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                              isDarkMode ? 'bg-slate-700' : 'bg-slate-100'
                            }`}
                          >
                            <svg
                              className="h-5 w-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              strokeWidth={2}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                              />
                            </svg>
                          </div>
                          <div>
                            <p
                              className={`text-sm font-medium ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
                            >
                              {t('settingsCurrentVersion')}
                            </p>
                            <p
                              className={`text-sm mt-0.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}
                            >
                              {pkg.version}
                            </p>
                          </div>
                        </div>
                      )}

                      <div className={`flex items-center gap-4 ${cardClasses}`}>
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                            isDarkMode ? 'bg-slate-700' : 'bg-slate-100'
                          }`}
                        >
                          <svg
                            className="h-5 w-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                            />
                          </svg>
                        </div>
                        <div>
                          <p
                            className={`text-sm font-medium ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
                          >
                            {t('aboutLicense')}
                          </p>
                          <p
                            className={`text-sm mt-0.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}
                          >
                            MIT
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <p
                  className={`flex-shrink-0 py-4 text-xs text-center ${isDarkMode ? 'text-slate-600' : 'text-slate-400'}`}
                >
                  {t('footerText')}
                </p>
              </div>
            )}

            {settingsTab === 'relatedTools' && (
              <div className="px-6 py-5">
                <div className="space-y-6">
                  <div>
                    <h2
                      className={`text-lg font-semibold ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}
                    >
                      {t('settingsRelatedTools')}
                    </h2>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}
                    >
                      {t('relatedToolsSubtitle')}
                    </p>
                  </div>

                  <div className="grid gap-4">
                    <a
                      href="https://image-dash.itea.dev"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-4 rounded-xl border p-4 transition-all hover:shadow-md ${
                        isDarkMode
                          ? 'border-slate-700 bg-slate-800 hover:border-slate-600'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg overflow-hidden ${
                          isDarkMode ? 'bg-slate-700' : 'bg-slate-100'
                        }`}
                      >
                        <img
                          src="https://image-dash.itea.dev/favicon.ico"
                          alt="Image Dash"
                          className="h-5 w-5"
                          crossOrigin="anonymous"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-sm font-medium ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
                        >
                          {t('toolImageDashName')}
                        </p>
                        <p
                          className={`text-sm mt-0.5 line-clamp-2 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}
                        >
                          {t('toolImageDashDesc')}
                        </p>
                      </div>
                      <svg
                        className={`h-4 w-4 flex-shrink-0 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </a>

                    <a
                      href="https://bg2x.itea.dev/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-4 rounded-xl border p-4 transition-all hover:shadow-md ${
                        isDarkMode
                          ? 'border-slate-700 bg-slate-800 hover:border-slate-600'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg overflow-hidden ${
                          isDarkMode ? 'bg-slate-700' : 'bg-slate-100'
                        }`}
                      >
                        <img
                          src="https://bg2x.itea.dev/favicon.ico"
                          alt="bg2x"
                          className="h-5 w-5"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-sm font-medium ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
                        >
                          {t('toolBg2xName')}
                        </p>
                        <p
                          className={`text-sm mt-0.5 line-clamp-2 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}
                        >
                          {t('toolBg2xDesc')}
                        </p>
                      </div>
                      <svg
                        className={`h-4 w-4 flex-shrink-0 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </a>

                    <a
                      href="https://inpaintx.itea.dev/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-4 rounded-xl border p-4 transition-all hover:shadow-md ${
                        isDarkMode
                          ? 'border-slate-700 bg-slate-800 hover:border-slate-600'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg overflow-hidden ${
                          isDarkMode ? 'bg-slate-700' : 'bg-slate-100'
                        }`}
                      >
                        <img
                          src="https://inpaintx.itea.dev/favicon.ico"
                          alt="InpaintX"
                          className="h-5 w-5"
                          crossOrigin="anonymous"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-sm font-medium ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
                        >
                          {t('toolInpaintXName')}
                        </p>
                        <p
                          className={`text-sm mt-0.5 line-clamp-2 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}
                        >
                          {t('toolInpaintXDesc')}
                        </p>
                      </div>
                      <svg
                        className={`h-4 w-4 flex-shrink-0 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </a>

                    <a
                      href="https://picnook.itea.dev/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-4 rounded-xl border p-4 transition-all hover:shadow-md ${
                        isDarkMode
                          ? 'border-slate-700 bg-slate-800 hover:border-slate-600'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg overflow-hidden ${
                          isDarkMode ? 'bg-slate-700' : 'bg-slate-100'
                        }`}
                      >
                        <img
                          src="https://picnook.itea.dev/favicon.ico"
                          alt="PicNook"
                          className="h-5 w-5"
                          crossOrigin="anonymous"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-sm font-medium ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
                        >
                          {t('toolPicNookName')}
                        </p>
                        <p
                          className={`text-sm mt-0.5 line-clamp-2 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}
                        >
                          {t('toolPicNookDesc')}
                        </p>
                      </div>
                      <svg
                        className={`h-4 w-4 flex-shrink-0 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
