// const { contextBridge, ipcRenderer } = require('electron');
// const fs = require('fs');
// const path = require('path');

// contextBridge.exposeInMainWorld('api', {
//   navegar: (destino) => ipcRenderer.send('navegar', destino),

//   salvar: (nomeArquivo, conteudo) => {
//     const caminho = path.join(__dirname, nomeArquivo);
//     fs.writeFileSync(caminho, JSON.stringify(conteudo, null, 2));
//   }
// });