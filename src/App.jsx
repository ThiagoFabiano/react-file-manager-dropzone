import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { FileManager } from "@cubone/react-file-manager"
import "@cubone/react-file-manager/dist/style.css"
import './App.css'

function App() {
  const [files, setFiles] = useState([
    {
      name: "Documents",
      isDirectory: true, // Folder
      path: "/Documents", // Located in Root directory
      updatedAt: "2024-09-09T10:30:00Z", // Last updated time
    },
    {
      name: "Pictures",
      isDirectory: true,
      path: "/Pictures", // Located in Root directory as well
      updatedAt: "2024-09-09T11:00:00Z",
    },
    {
      name: "Pic.png",
      isDirectory: false, // File
      path: "/Pictures/Pic.png", // Located inside the "Pictures" folder
      updatedAt: "2024-09-08T16:45:00Z",
      size: 2048, // File size in bytes (example: 2 KB)
    },
  ])

  const handleDrop = useCallback(async (acceptedFiles) => {
    const newFiles = [];
    const foldersSet = new Set();

    for (const file of acceptedFiles) {
      if (file.webkitRelativePath) {
        // Arquivo de uma pasta (quando webkitdirectory é usado)
        const pathParts = file.webkitRelativePath.split('/');
        const fileName = pathParts[pathParts.length - 1];
        // Adicionar todas as pastas do caminho
        let folderPath = '';
        for (let i = 0; i < pathParts.length - 1; i++) {
          folderPath += '/' + pathParts[i];
          if (!foldersSet.has(folderPath)) {
            foldersSet.add(folderPath);
            newFiles.push({
              name: pathParts[i],
              isDirectory: true,
              path: folderPath,
              updatedAt: new Date().toISOString(),
            });
          }
        }
        // Adicionar o arquivo na pasta correta
        newFiles.push({
          name: fileName,
          isDirectory: false,
          path: '/' + file.webkitRelativePath,
          updatedAt: new Date().toISOString(),
          size: file.size,
        });
      } else {
        // Arquivo individual
        newFiles.push({
          name: file.name,
          isDirectory: false,
          path: '/' + file.name,
          updatedAt: new Date().toISOString(),
          size: file.size,
        });
      }
    }

    // Filtrar duplicatas e adicionar aos arquivos existentes
    const uniqueNewFiles = newFiles.filter(newFile =>
      !files.some(existingFile => existingFile.path === newFile.path)
    );

    setFiles(prevFiles => [...prevFiles, ...uniqueNewFiles]);
  }, [files]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: handleDrop,
    multiple: true,
  })

  return (
    <div className="app-container">
      <h1 className="app-title">React File Manager com Dropzone</h1>
      
      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={`dropzone ${isDragActive ? 'active' : ''}`}
      >
        <input {...getInputProps()} webkitdirectory="true" directory="true" multiple />
        {isDragActive ? (
          <p>Solte os arquivos aqui...</p>
        ) : (
          <div>
            <p>Arraste e solte arquivos ou pastas aqui, ou clique para selecionar</p>
            <p className="hint">
              Suporta arquivos individuais e pastas completas
            </p>
          </div>
        )}
      </div>

      {/* Botão adicional para upload de pastas */}
      <div style={{ display: 'flex', gap: '10px' }}>
        <input
          type="file"
          multiple
          onChange={(e) => handleDrop(Array.from(e.target.files))}
          style={{ display: 'none' }}
          id="file-input"
        />
        <input
          type="file"
          webkitdirectory="true"
          directory="true"
          multiple
          onChange={(e) => handleDrop(Array.from(e.target.files))}
          style={{ display: 'none' }}
          id="folder-input"
        />
        <button 
          onClick={() => document.getElementById('file-input').click()}
          style={{
            padding: '10px 20px',
            backgroundColor: '#646cff',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Selecionar Arquivos
        </button>
        <button 
          onClick={() => document.getElementById('folder-input').click()}
          style={{
            padding: '10px 20px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Selecionar Pasta
        </button>
      </div>

      {/* File Manager */}
      <div className="file-manager-container">
        <FileManager files={files} />
      </div>
    </div>
  )
}

export default App
