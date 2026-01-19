# Design e Estilos - Planejador de Quadrinhos e Livros

## 🎨 Paleta de Cores

### Cores Principais
- **Azul Primário:** `#1e88e5` - Usado em cabeçalhos, botões principais, links
- **Verde Secundário:** `#43a047` - Usado em botões secundários, progresso positivo
- **Vermelho de Alerta:** `#e53935` - Usado em botões de perigo, status negativo
- **Texto Principal:** `#212121` - Texto escuro sobre fundo claro
- **Texto Secundário:** `#666` - Texto de apoio, menos destaque
- **Fundo Claro:** `#f5f5f5` - Cor de fundo geral
- **Branco:** `#ffffff` - Cards, modais, elementos brancos
- **Cinza de Borda:** `#e0e0e0` - Separadores, bordas sutis

### Gradientes
- **Primário:** `linear-gradient(135deg, #1e88e5, #1565c0)` - Botões e destaques
- **Secundário:** `linear-gradient(135deg, #43a047, #2e7d32)` - Ações positivas
- **Barra Nav:** `linear-gradient(135deg, #1e88e5, #43a047)` - Cabeçalho vibrante

## 🔤 Tipografia

**Font-Family:** `'Segoe UI', Tahoma, Geneva, Verdana, sans-serif`

### Tamanhos
- **Títulos Grandes:** `2.5em` (40px)
- **Títulos Médios:** `1.8em` (28px)
- **Títulos Pequenos:** `1.3em` (20px)
- **Texto Normal:** `1em` (16px)
- **Texto Pequeno:** `0.9em` (14px)
- **Labels:** `0.95em` (15px)

### Pesos
- **Fino:** 200 (textos secundários)
- **Normal:** 400 (corpo do texto)
- **Semibold:** 500 (labels)
- **Bold:** 600 (títulos de cards, headings)
- **Extra Bold:** 700 (grandes títulos)

## 🎯 Layout

### Estrutura Principal
```
┌─────────────────────────────────────┐
│  Barra de Navegação (Fixa)         │
├─────────────────────────────────────┤
│                                     │
│  Cabeçalho com Canvas Animado      │ (Login apenas)
│                                     │
├─────────────────────────────────────┤
│                                     │
│  Container Principal (max 1200px)   │
│                                     │
│  ┌──────────┬──────────┬────────┐  │
│  │  Cards   │  Cards   │ Cards  │  │
│  └──────────┴──────────┴────────┘  │
│                                     │
└─────────────────────────────────────┘
```

### Breakpoints Responsivos
- **Desktop:** 1200px+ (grid 3+ colunas)
- **Tablet:** 768px - 1199px (grid 2 colunas)
- **Mobile:** 480px - 767px (grid 1 coluna)
- **Extra Mobile:** <480px (stack vertical)

## 🎬 Animações

### Transições Suaves
```css
transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
```

### Efeitos Hover

**Botões:**
- Elevar verticalmente: `translateY(-2px)`
- Aumentar sombra
- Mudança de gradiente

**Cards:**
- Elevar: `translateY(-8px)`
- Ampliar sombra
- Adicionar borda colorida
- Alterar background para gradiente suave

**Links e Elementos Interativos:**
- Mudança de cor
- Suave transformação scale
- Realce com sombra interna

### Animações de Entrada
- **slideInUp:** Elemento entra de baixo
- **slideInDown:** Elemento entra de cima
- **fadeIn:** Desvanecer entrada

## 📦 Componentes Principais

### Cards
```
┌──────────────────┐
│   Número Grande  │
│   Label Pequeno  │
└──────────────────┘
```
- Sombra suave
- Borda transparente (2px)
- Hover com elevação e borda azul
- Background gradiente ao hover

### Botões
```
┌───────────────┐
│  TEXTO BOTÃO  │
└───────────────┘
```

**Estilos:**
- **Primário:** Azul com texto branco
- **Secundário:** Verde com texto branco
- **Perigo:** Vermelho com texto branco
- Todos com estados hover/active
- Padding: 12px 24px
- Border-radius: 8px
- Transição suave

### Formulários
```
Label
┌─────────────────────┐
│  Input/Select       │
└─────────────────────┘
```

- Border: 2px solid #e0e0e0
- Focus: border azul, sombra azul
- Border-radius: 8px
- Padding: 12px 16px
- Font: herança da página

### Modais
```
┌─────────────────────────────┐
│  X      Título Modal        │
├─────────────────────────────┤
│                             │
│   Conteúdo do Modal         │
│                             │
└─────────────────────────────┘
```

- Overlay escuro com transparência
- Animação slideInDown
- Max-width: 500px (normal) ou 90% (large)
- Max-height: 80vh com scroll
- Sombra grande
- Bem centrado

### Calendário
```
Dom  Seg  Ter  Qua  Qui  Sex  Sab
┌────┬────┬────┬────┬────┬────┬────┐
│ 1  │ 2  │ 3  │ 4  │ 5  │ 6  │ 7  │
├────┼────┼────┼────┼────┼────┼────┤
│ 8  │ 9  │10  │11  │12  │13  │14  │
└────┴────┴────┴────┴────┴────┴────┘
```

- Células clicáveis
- Hover com fundo azul claro
- Hoje com borda verde
- Dias de outro mês cinzento
- Fotos mostradas dentro das células

### Barra de Progresso
```
┌─────────────────────────┐
│███████░░░░░░░░░░░░░░░  │ 35%
└─────────────────────────┘
```

- Background cinza claro
- Preenchimento gradiente azul-verde
- Border-radius: 15px
- Animação suave de width
- Height: 30px

## 🌓 Tema

### Cores em Diferentes Estados

**Normal:**
- Background: Branco
- Texto: Escuro
- Borda: Cinza claro

**Hover:**
- Background: Gradiente sutil
- Texto: Cor primária
- Borda: Cor primária
- Sombra: Ampliada

**Active/Focused:**
- Sombra em volta
- Transformação aplicada
- Cor mais saturada

**Desabled:**
- Opacidade reduzida
- Cursor not-allowed
- Sem transições de hover

## 📐 Espaçamento

### Padding (Interno)
- Cards: 25px
- Formulários: 30px
- Botões: 12px (vertical) x 24px (horizontal)
- Inputs: 12px (vertical) x 16px (horizontal)
- Elementos: 15-20px

### Margin (Externo)
- Seções: 60px inferior
- Cards Grid: 20px gap
- Items em lista: 10px inferior
- Título h2: 25px inferior

### Gaps (Flex/Grid)
- Botões em linha: 15px
- Grid Cards: 20px
- Formulário: 15-20px

## 🔍 Detalhes de UX

### Feedback Visual
1. **Hover:** Elemento reage ao mouse
2. **Click:** Animação de press
3. **Carregamento:** Spinner (se aplicável)
4. **Sucesso:** Alert positivo
5. **Erro:** Alert com cor de perigo

### Cursor States
- Padrão: arrow
- Botões/Links: pointer
- Texto: text
- Disabled: not-allowed

### Acessibilidade
- Contraste de cores atende WCAG
- Focus visível em todos elementos
- Labels associados a inputs
- Texto alternativo em imagens
- Navegação por teclado funcional

## 📱 Mobile First

- Base: Estilos mobile
- Expansão: Media queries
- Touch: Elementos maiores (min 44px)
- Legibilidade: Fontes maiores em mobile
- Toque: Sem hover states

## 🎨 Inspirações de Design

- Material Design (Google) - Sombras, tipografia, cores
- Modern Web Design - Gradientes, animações suaves
- Minimalismo - Espaço em branco, clareza
- Funcionalismo - Forma segue função

## 🔧 CSS Variables (Custom Properties)

Definidas em `:root`:
```css
--primary-color: #1e88e5
--secondary-color: #43a047
--danger-color: #e53935
--text-primary: #212121
--text-secondary: #666
--bg-light: #f5f5f5
--bg-dark: #ffffff
--border-color: #e0e0e0
--shadow: 0 2px 8px rgba(0, 0, 0, 0.1)
--shadow-lg: 0 8px 16px rgba(0, 0, 0, 0.15)
--transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1)
```

Uso: `color: var(--primary-color);`

## 📊 Proporções

- Largura máxima: 1200px
- Navbar altura: ~60px
- Cards aspect ratio: 1:1 (quadrado)
- Calendario células: 100px height
- Modal: ~500px max-width

---

**Última atualização:** 19 de Janeiro de 2026

Todas as cores, tamanhos e espaçamentos foram escolhidos para criar uma experiência visual moderna, profissional e agradável ao usuário.
