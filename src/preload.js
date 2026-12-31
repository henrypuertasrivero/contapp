const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  getCompanies: () => ipcRenderer.invoke('get-companies'),
  createCompany: (data) => ipcRenderer.invoke('create-company', data),
  deleteCompany: (companyId) => ipcRenderer.invoke('delete-company', companyId),
  updateCompanyPeriod: (payload) => ipcRenderer.invoke('update-company-period', payload),
  loadCompanyExcel: (company) => ipcRenderer.invoke('load-company-excel', company),
  saveCompanyExcel: (payload) => ipcRenderer.invoke('save-company-excel', payload),
  getAccountantData: () => ipcRenderer.invoke('get-accountant-data'),
  saveAccountantData: (data) => ipcRenderer.invoke('save-accountant-data', data),
  getAppSettings: () => ipcRenderer.invoke('get-app-settings'),
  setAutoLaunch: (payload) => ipcRenderer.invoke('set-auto-launch', payload),
  dismissStartupPrompt: () => ipcRenderer.invoke('dismiss-startup-prompt'),
  migrateLegacyData: () => ipcRenderer.invoke('migrate-legacy-data'),
  showNotification: (payload) => ipcRenderer.invoke('show-notification', payload),
  getTokenStatus: () => ipcRenderer.invoke('get-token-status'),
  activateToken: (token) => ipcRenderer.invoke('activate-token', token),
  revalidateNotepad: () => ipcRenderer.invoke('revalidate-notepad'),
  openLicenseFile: () => ipcRenderer.invoke('open-license-file'),
  aiGetConfig: () => ipcRenderer.invoke('ai-get-config'),
  aiPickImage: () => ipcRenderer.invoke('ai-pick-image'),
  aiReadFile: (payload) => ipcRenderer.invoke('ai-read-file', payload),
  aiAnalyzeEntry: (payload) => ipcRenderer.invoke('ai-analyze-entry', payload),
  aiChatCorrect: (payload) => ipcRenderer.invoke('ai-chat-correct', payload),
  aiAnalyzeFiscal: (payload) => ipcRenderer.invoke('ai-analyze-fiscal', payload),
  aiChatFiscal: (payload) => ipcRenderer.invoke('ai-chat-fiscal', payload),
  aiChatAssistant: (payload) => ipcRenderer.invoke('ai-chat-assistant', payload),
  openDataFolder: () => ipcRenderer.invoke('open-data-folder'),
  exportPdf: (payload) => ipcRenderer.invoke('export-pdf', payload),
  minimizeWindow: () => ipcRenderer.invoke('window-minimize'),
  maximizeWindow: () => ipcRenderer.invoke('window-maximize'),
  closeWindow: () => ipcRenderer.invoke('window-close'),
  isWindowMaximized: () => ipcRenderer.invoke('window-is-maximized'),
  onWindowMaximizeChanged: (callback) => {
    ipcRenderer.on('window-maximize-changed', (_event, isMaximized) => callback(isMaximized));
  }
});
