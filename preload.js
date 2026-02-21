const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  getDiary: (date) => ipcRenderer.invoke('get-diary', date),
  saveDiary: (data) => ipcRenderer.invoke('save-diary', data),
  deleteDiary: (date) => ipcRenderer.invoke('delete-diary', date),
  listDeleted: () => ipcRenderer.invoke('list-deleted'),
  restoreDiary: (date) => ipcRenderer.invoke('restore-diary', date),
  permanentDelete: (date) => ipcRenderer.invoke('permanent-delete', date),
  exportDiary: (diary) => ipcRenderer.invoke('export-diary', diary),
  importDiary: () => ipcRenderer.invoke('import-diary')
});