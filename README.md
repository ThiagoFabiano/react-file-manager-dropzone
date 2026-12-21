# React File Manager com Dropzone

Este projeto demonstra o uso da biblioteca `@cubone/react-file-manager` junto com `react-dropzone` para criar uma interface de gerenciamento de arquivos com suporte a drag-and-drop.

## Funcionalidades

- ✅ **File Manager**: Visualização hierárquica de arquivos e pastas
- ✅ **Dropzone**: Área de drag-and-drop para upload de arquivos
- ✅ **Upload de Arquivos**: Suporte a arquivos individuais
- ✅ **Upload de Pastas**: Suporte a upload de pastas completas com estrutura
- ✅ **Interface Responsiva**: Layout que se adapta a diferentes tamanhos de tela
- ✅ **Detecção de Duplicatas**: Evita adicionar arquivos/pastas já existentes

## Tecnologias Utilizadas

- **React 18** - Framework JavaScript
- **Vite** - Build tool e dev server
- **@cubone/react-file-manager** - Componente de gerenciamento de arquivos
- **react-dropzone** - Componente de drag-and-drop
- **CSS3** - Estilização customizada

## Como Usar

### Instalação

```bash
cd teste_file_manager_react
npm install
```

### Executar o Projeto

```bash
npm run dev
```

O projeto estará disponível em `http://localhost:5173/`

## Funcionalidades da Interface

### 1. Dropzone (Área de Upload)
- **Drag & Drop**: Arraste arquivos ou pastas diretamente para a área pontilhada
- **Click to Upload**: Clique na área para abrir o seletor de arquivos
- **Feedback Visual**: A área muda de cor quando arquivos são arrastados sobre ela

### 2. Botões de Seleção
- **Selecionar Arquivos**: Abre diálogo para selecionar múltiplos arquivos
- **Selecionar Pasta**: Abre diálogo para selecionar uma pasta completa

### 3. File Manager
- **Visualização em Árvore**: Mostra arquivos e pastas em estrutura hierárquica
- **Informações**: Exibe nome, tipo (pasta/arquivo), caminho e data de modificação
- **Tamanho dos Arquivos**: Mostra o tamanho em bytes para arquivos

## Estrutura do Código

### Componente Principal (App.jsx)

```jsx
import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { FileManager } from "@cubone/react-file-manager"
import "@cubone/react-file-manager/dist/style.css"
```

### Estado dos Arquivos

O estado `files` mantém um array de objetos com a estrutura:

```javascript
{
  name: "nome-do-arquivo.ext",
  isDirectory: false, // true para pastas
  path: "/caminho/completo/arquivo.ext",
  updatedAt: "2024-09-09T10:30:00Z",
  size: 2048 // apenas para arquivos
}
```

### Lógica de Upload

A função `handleDrop` processa os arquivos/pastas:

1. **Arquivos Individuais**: Adicionados diretamente ao root (/)
2. **Arquivos de Pastas**: Detecta estrutura via `webkitRelativePath`
3. **Criação de Estrutura**: Cria automaticamente as pastas necessárias
4. **Prevenção de Duplicatas**: Filtra arquivos/pastas já existentes

## Melhorias Possíveis

- [ ] **Exclusão de Arquivos**: Adicionar funcionalidade para remover itens
- [ ] **Edição de Nomes**: Permitir renomear arquivos e pastas
- [ ] **Download**: Implementar download de arquivos
- [ ] **Prévia de Imagens**: Mostrar thumbnail para imagens
- [ ] **Busca**: Adicionar campo de pesquisa
- [ ] **Filtros**: Filtrar por tipo de arquivo
- [ ] **Ordenação**: Diferentes critérios de ordenação
- [ ] **Contexto Menu**: Menu de clique direito com ações
- [ ] **Progress Bar**: Mostrar progresso durante upload de arquivos grandes
- [ ] **Validação de Arquivos**: Limitar tipos e tamanhos de arquivo

## Exemplo de Uso Avançado

Para integrar com um backend, você pode modificar a função `handleDrop`:

```javascript
const handleDrop = useCallback(async (acceptedFiles) => {
  // Upload para servidor
  const formData = new FormData();
  acceptedFiles.forEach(file => {
    formData.append('files', file);
  });
  
  try {
    const response = await fetch('/api/upload', {
      method: 'POST',
      body: formData
    });
    
    const uploadedFiles = await response.json();
    
    // Atualizar estado com resposta do servidor
    setFiles(prevFiles => [...prevFiles, ...uploadedFiles]);
  } catch (error) {
    console.error('Erro no upload:', error);
  }
}, []);
```

## Licença

Este projeto é apenas um exemplo/demonstração e pode ser usado livremente para fins educacionais.
