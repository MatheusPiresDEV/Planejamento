# Planejador de Quadrinhos e Livros

Aplicação web responsiva e moderna para planejamento de compras e acompanhamento de leituras de quadrinhos e livros.

## Características Principais

✓ **Totalmente Responsivo** - Funciona perfeitamente em celulares, tablets e desktops
✓ **Design Moderno** - Interface bonita com gradientes, sombras e animações fluidas
✓ **Sem Backend** - Todos os dados são salvos localmente via localStorage
✓ **100% em Português** - Interface completamente em português
✓ **Efeitos Hover** - Todos os elementos interativos possuem efeitos visuais
✓ **Tema Escuro e Claro** - Compatível com preferências do sistema

## Funcionalidades

### Tela de Login
- Campo para Nome
- Campo para Data de Aniversário
- Autenticação local com localStorage
- Impossibilidade de voltar à tela de login sem clicar em "Sair"

### Tela Inicial
- Mensagem de boas-vindas personalizada
- Barra de progresso até o próximo aniversário
- Contagem regressiva com dias, horas, minutos e segundos
- Cards com estatísticas de Planejamento
- Cards com estatísticas de Acompanhamento
- Acesso rápido a Dashboards e Listas

### Aba Planejamento
- **Calendário Interativo** (até 2040)
  - Clique em um dia para adicionar item
  - Visualize fotos dos itens no calendário
  - Navegação por mês e ano
  - Destaque para data de hoje

- **Formulário de Adição**
  - Nome
  - Preço
  - Foto (URL ou upload)
  - Marca (Marvel, DC, Outro)
  - Categoria (HQ, Livro, Outro)
  - Status de compra
  - Data específica (via calendário)

- **Lista de Itens**
  - Editar item
  - Deletar item
  - Marcar como comprado/não comprado
  - Visualizar detalhes completos

- **Cards de Resumo**
  - Quantidade no carrinho
  - Quantidade comprada
  - Quantidade não comprada
  - Percentual de compra
  - Preço total do carrinho
  - Total já gasto

### Aba Acompanhamento
- Adicionar itens já adquiridos
- Categorias especiais para HQ (Personagem + Marca)
- Categorias especiais para Livros (Marca/Série)
- Marcar como lido/não lido
- Dashboard com gráficos
- Lista completa de itens

- **Cards de Resumo**
  - Quantidade de HQs
  - Quantidade de Livros
  - Percentual de itens lidos
  - Total lidos
  - Total não lidos

### Aba Dados Preexistentes
- **Copiar** - Exportar todos os dados em JSON
- **Colar** - Importar dados de outro dispositivo
- **Imprimir** - Gerar relatório formatado com todas as informações
- Card com total de itens no sistema

### Aba Configurações
- Editar Nome
- Editar Data de Aniversário
- Botão Sair (com confirmação)
- Ao sair, limpa localStorage e reinicia o site

### Dashboards
- **Gráfico de Barras** - Quantidade por marca
- **Gráfico de Pizza** - Proporção comprado/não comprado (planejamento) ou lido/não lido (acompanhamento)
- **Gráfico de Linha** - Distribuição de valores

## Como Usar

### Instalação
1. Extraia os arquivos na pasta desejada
2. Abra `index.html` em um navegador web
3. O site funcionará completamente offline após o carregamento

### Primeiros Passos
1. Preencha seu Nome e Data de Aniversário na tela de login
2. Clique em "Enviar"
3. Explore as diferentes abas e comece a adicionar itens

### Adicionar Planejamento
1. Vá para a aba "Planejamento"
2. Clique em um dia no calendário OU use o formulário abaixo
3. Preencha os dados do item
4. Clique em "Adicionar Item"

### Acompanhamento
1. Vá para a aba "Acompanhamento"
2. Preencha os dados do item já comprado
3. Marque como lido ou não lido conforme necessário

### Gerar Relatório
1. Vá para a aba "Dados Preexistentes"
2. Clique em "Imprimir" para gerar um PDF com todos os dados
3. Configure as opções de impressão conforme necessário

### Fazer Backup
1. Vá para a aba "Dados Preexistentes"
2. Clique em "Copiar Todos os Dados"
3. Salve o JSON em um arquivo de texto

### Restaurar Backup
1. Vá para a aba "Dados Preexistentes"
2. Clique em "Colar Dados"
3. Cole o JSON copiado anteriormente
4. Clique em "Colar"

## Detalhes Técnicos

**Linguagens:**
- HTML5 (estrutura)
- CSS3 (estilos responsivos)
- JavaScript Vanilla (lógica)

**Bibliotecas Externas:**
- GSAP (animação de fundo)
- Chart.js (gráficos)

**Armazenamento:**
- localStorage (dados do usuário, planejamento, acompanhamento)

**Responsividade:**
- Breakpoints: 1200px, 768px, 480px
- CSS Grid e Flexbox
- Media queries completas

## Compatibilidade

✓ Chrome/Chromium
✓ Firefox
✓ Safari
✓ Edge
✓ Opera
✓ Navegadores Mobile (iOS Safari, Chrome Mobile, Firefox Mobile)

## Notas Importantes

1. **Dados Locais** - Todos os dados são armazenados no navegador. Limpar cache/cookies pode deletar os dados.
2. **Backup** - Use a função "Copiar" regularmente para fazer backup dos seus dados.
3. **Sincronização** - Para sincronizar entre dispositivos, use copiar/colar dados.
4. **Privacidade** - Nenhum dado é enviado para servidores externos.

## Melhorias Futuras Possíveis

- Exportar/importar em CSV
- Relatórios mais detalhados
- Integração com cloud storage
- App mobile nativa
- Sincronização entre dispositivos
- Temas customizáveis

## Suporte

Para reportar bugs ou sugerir melhorias, edite os arquivos conforme necessário.

---

Desenvolvido com cuidado para melhorar seu planejamento de leituras e compras.

**Última atualização:** 18 de Janeiro de 2026