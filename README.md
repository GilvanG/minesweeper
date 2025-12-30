# 💣 Campo Minado (Minesweeper)

Um jogo clássico de Campo Minado moderno e responsivo, construído com React, TypeScript e Tailwind CSS.

## 🎮 Características

### ✨ Funcionalidades Principais

- **3 Níveis de Dificuldade**

  - 🟢 Fácil: 8x8 com 15 minas
  - 🟡 Médio: 12x12 com 30 minas
  - 🔴 Difícil: 16x16 com 60 minas

- **Primeiro Clique Seguro**: O primeiro clique sempre revela uma área segura sem bombas
- **Controles Intuitivos**:
  - Desktop: Clique esquerdo para revelar, clique direito para marcar bandeira
  - Mobile: Toque para revelar, botão "Bandeira" para alternar modo de marcação
- **Revelação Automática**: Cliques em células vazias revelam automaticamente as adjacentes
- **Detecção de Vitória**: O jogo identifica automaticamente quando você venceu
- **Sistema de Estatísticas**: Contador de vitórias e derrotas persistente

### 🎨 Design Moderno

- Interface com gradientes vibrantes em roxo, azul e ciano
- Animações suaves e transições fluidas
- Efeitos de hover, sombras e brilho (glow)
- Design responsivo para desktop e mobile
- Animação de pulse durante geração do campo
- Emojis e ícones para melhor experiência visual

### 📱 Responsividade

- Layout adaptativo para diferentes tamanhos de tela
- Células redimensionam automaticamente
- Interface otimizada para touch e mouse
- Experiência consistente em desktop e mobile

## 🚀 Como Executar

### Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn

### Instalação

1. **Clone o repositório**

```bash
git clone https://github.com/seu-usuario/campo-minado.git
cd campo-minado
```

2. **Instale as dependências**

```bash
npm install
```

3. **Execute o projeto em modo desenvolvimento**

```bash
npm run dev
```

4. **Acesse no navegador**

```
http://localhost:5173
```

### Build para Produção

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/`.

### Preview da Build

```bash
npm run preview
```

## 🛠️ Tecnologias Utilizadas

- **React 18+** - Biblioteca JavaScript para interfaces
- **TypeScript 5+** - Superset tipado do JavaScript
- **Vite** - Build tool e dev server ultra-rápido
- **Tailwind CSS 3+** - Framework CSS utility-first
- **Lucide React** - Biblioteca de ícones moderna

## 🎯 Como Jogar

1. **Escolha o nível de dificuldade** (Fácil, Médio ou Difícil)
2. **Clique em qualquer célula** para começar - o primeiro clique é sempre seguro!
3. **Revele todas as células sem bombas** para vencer
4. **Use bandeiras** para marcar células suspeitas de conter bombas
5. **Números indicam** quantas bombas existem nas células adjacentes

### Controles

#### Desktop

- **Clique Esquerdo**: Revela a célula
- **Clique Direito**: Marca/desmarca bandeira

#### Mobile

- **Toque**: Revela a célula (quando modo bandeira está desativado)
- **Botão Bandeira**: Alterna entre modo revelar e modo marcar bandeira

## 🐛 Problemas Conhecidos

Nenhum problema conhecido no momento. Se encontrar algum bug, por favor abra uma [issue](https://github.com/seu-usuario/campo-minado/issues).

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer um fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abrir um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Autor

Desenvolvido por [GilvanG](https://github.com/GilvanG)
