// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts
const { ipcRenderer, contextBridge } = require('electron');



contextBridge.exposeInMainWorld('noteMaking',{
    openFile:()=>{
        return ipcRenderer.invoke('open-file')
    },
    saveFile:(content)=>{
        return ipcRenderer.invoke('save-file', content)
    }
})