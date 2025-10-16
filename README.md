# Pokédex 🎮

🔗 **[Acesse a Pokédex aqui](https://elarabortolotto.github.io/pokedex/)**

Uma aplicação web interativa para explorar e descobrir informações sobre todos os Pokémons usando a PokéAPI.

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Como Usar](#como-usar)
- [Estrutura de Arquivos](#estrutura-de-arquivos)
- [API Utilizada](#api-utilizada)

---

## 📖 Sobre o Projeto

A Pokédex é uma aplicação web que permite aos usuários explorar um banco de dados completo de Pokémons. Você pode buscar Pokémons por número ou nome, visualizar detalhes completos incluindo tipos, estatísticas, altura, peso e habilidades.

---

## ✨ Funcionalidades

### Página Principal (index.html)
- 📱 **Listagem de Pokémons**: Exibe todos os 1302 Pokémons disponíveis
- 🔍 **Busca Dinâmica**: Procure Pokémons por número ou nome em tempo real
- 🎯 **Filtros**: Escolha entre buscar por número ou por nome
- 🖼️ **Imagens com Fallback**: Carrega imagens de múltiplas fontes para garantir que sempre apareça algo
- 📱 **Design Responsivo**: Interface adaptada para dispositivos móveis

### Página de Detalhes (detail.html)
- 🎨 **Cores Dinâmicas**: A página muda de cor baseada no tipo principal do Pokémon
- 📊 **Estatísticas**: Visualize HP, Ataque, Defesa, Ataque Especial e mais
- 📝 **Descrição**: Leia sobre o Pokémon em português (com fallback para inglês)
- 🎯 **Tipo e Habilidades**: Veja todos os tipos e habilidades do Pokémon
- 🔄 **Navegação**: Use setas para navegar entre Pokémons anteriores/próximos
- 📐 **Informações Físicas**: Altura e peso do Pokémon

---

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura da página
- **CSS3**: Estilização e design responsivo
- **JavaScript (ES6+)**: Lógica da aplicação
- **PokéAPI**: Fonte de dados dos Pokémons
- **Fetch API**: Requisições de dados

---

## 🚀 Como Usar

### 1. Clonar ou Baixar o Projeto
```bash
git clone <url-do-repositorio>
cd pokedex
```

### 2. Abrir no Navegador
Simplesmente abra o arquivo `index.html` no seu navegador preferido. Não é necessário servidor local.

### 3. Navegação

**Na página principal:**
- Digite um número (ex: "1") para buscar Pokémon por ID
- Digite um nome (ex: "pikachu") para buscar por nome
- Clique no ícone de classificação para alternar entre busca por número ou nome
- Clique no ícone "X" para limpar a busca
- Clique em um Pokémon para ver detalhes

**Na página de detalhes:**
- Use as setas (◀ ▶) para navegar entre Pokémons
- Clique em "Voltar para o início" para retornar à lista
- Visualize todas as informações do Pokémon

---

## 📁 Estrutura de Arquivos

```
pokedex/
├── index.html              # Página principal (lista de Pokémons)
├── detail.html             # Página de detalhes do Pokémon
├── pokemon.js              # Lógica da página principal
├── pokemon-detail.js       # Lógica da página de detalhes
├── style.css               # Estilos da aplicação
└── assets/                 # Pasta com imagens e ícones
    ├── pokeball.svg
    ├── pokemon-placeholder.png
    ├── search.svg
    ├── cross.svg
    ├── sorting.svg
    ├── back-to-home.svg
    ├── weight.svg
    ├── height.svg
    ├── chevron_left.svg
    ├── chevron_right.svg
    └── pokedex.svg
```

---

## 🔧 Funcionalidades Técnicas

### Busca
- **Por Número**: Filtra Pokémons pelo ID (começa com)
- **Por Nome**: Filtra Pokémons pelo nome (começa com)
- Atualização em tempo real (keyup)

### Cores Dinâmicas
Os tipos de Pokémons possuem cores associadas:
- 🔴 Fogo: `#F08030`
- 🔵 Água: `#6890F0`
- ⚡ Elétrico: `#F8D030`
- 🌿 Grama: `#78C850`
- E muitos outros...

### Descrições Multilíngues
- Primeiro, tenta buscar descrição em **Português**
- Se não encontrar, usa **Inglês** como fallback
- Remove caracteres especiais de formatação

---

## 🌐 API Utilizada

**PokéAPI** - https://pokeapi.co/

A aplicação utiliza os seguintes endpoints:
- `/pokemon?limit=1302` - Lista de todos os Pokémons
- `/pokemon/{id}` - Detalhes específicos do Pokémon
- `/pokemon-species/{id}` - Informações da espécie e descrição

---

## 🎨 Paleta de Cores

| Elemento | Cor |
|----------|-----|
| Primária | `#dc0a2d` (Vermelho) |
| Texto Escuro | `#212121` |
| Texto Médio | `#666666` |
| Fundo | `#efefef` |
| Branco | `#ffffff` |

---

## 📱 Compatibilidade

- ✅ Chrome
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Navegadores móveis

---

## 🐛 Dicas de Troubleshooting

| Problema | Solução |
|----------|---------|
| Imagens não aparecem | Verificar conexão com internet (PokéAPI requer acesso externo) |
| Busca não funciona | Certifique-se de estar digitando caracteres válidos |
| Página fica branca | Abra o console (F12) e verifique se há erros |

---

## 📝 Notas Importantes

- A aplicação carrega **1302 Pokémons** no início. Pode levar alguns segundos.
- As imagens são carregadas de múltiplas fontes (dream-world, official-artwork, sprites)
- Sem conexão com a internet, a aplicação não funciona (depende da PokéAPI)

---

## 👨‍💻 Desenvolvido Por

Projeto Pokédex interativa com HTML, CSS e JavaScript puro.

---

## 📄 Licença

Este projeto utiliza dados da [PokéAPI](https://pokeapi.co/), que está sob licença dedicada ao domínio público.

---

## 🎯 Possíveis Melhorias Futuras

- [ ] Adicionar filtro por tipo
- [ ] Implementar favoritos (usando localStorage)
- [ ] Modo escuro/claro
- [ ] Página com comparação entre Pokémons
- [ ] Histórico de buscas
- [ ] Categorias e gerações

---

Divirta-se explorando todos os Pokémons! 🚀✨
