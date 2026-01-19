# Guia Completo - Planejador de Quadrinhos e Livros

## Bem-vindo!

Este é o seu guia passo a passo para usar a aplicação de planejamento de forma eficaz.

---

## 1. PRIMEIRO ACESSO

### Tela de Login
Quando você abre o site pela primeira vez, verá a tela de login com dois campos:

**Nome:** Digite seu nome completo
**Data de Aniversário:** Selecione sua data de nascimento

Exemplo:
- Nome: `João Silva`
- Data: `15/05/1990`

Após preencher, clique em **"Enviar"** e você será redirecionado para a Tela Inicial.

> **Dica:** Se você fechar o navegador, os dados serão mantidos e você verá a Tela Inicial novamente.

---

## 2. TELA INICIAL

A Tela Inicial é seu painel principal com:

### Seção de Aniversário
- **Barra de Progresso:** Mostra quantos dias até seu próximo aniversário
- **Contagem Regressiva:** Tempo exato em dias, horas, minutos e segundos

### Seção de Acompanhamento
Cards mostrando:
- 📚 **Quadrinhos:** Total de quadrinhos no seu acervo
- 📖 **Livros:** Total de livros no seu acervo
- 📊 **Percentual Total:** % de itens lidos vs não lidos
- ✅ **Lidos:** Quantidade de itens já lidos
- ❌ **Não Lidos:** Quantidade de itens ainda não lidos

**Ações Disponíveis:**
- Dashboard: Vê gráficos dos seus dados
- Lista: Vê todos os itens em formato de lista

### Seção de Planejamento
Cards mostrando:
- 🛒 **No Carrinho:** Itens não comprados ainda
- ✅ **Comprado:** Itens já adquiridos
- ❌ **Não Comprado:** Itens ainda não comprados
- 📊 **Percentual:** % de compras realizadas
- 💰 **Preço Total:** Valor total dos itens no carrinho
- 💸 **Já Gasto:** Quanto você já gastou

**Ações Disponíveis:**
- Dashboard: Vê gráficos dos seus dados
- Lista: Vê todos os itens em formato de lista

---

## 3. ABA PLANEJAMENTO

Esta aba é para planejar suas compras futuras.

### Calendário Interativo

**Como Usar:**
1. Selecione o **mês** e **ano** desejados
2. Clique em qualquer **dia do calendário**
3. Um formulário aparecerá para adicionar um item

**O que acontece:**
- Itens adicionados aparecem como fotos no dia
- Você pode clicar na foto para editar o item
- A data fica vinculada ao item

**Características:**
- Dias do mês anterior/próximo aparecem em cinza (não clicáveis)
- O dia de hoje tem destaque especial
- Suporta até 2040

### Formulário de Adição Rápida

Abaixo do calendário existe um formulário para adicionar itens **sem data específica**.

**Campos:**
- **Nome:** Nome do item (obrigatório)
- **Preço:** Valor em reais (obrigatório)
- **Foto:** URL da imagem ou upload do seu PC
- **Marca:** 
  - Marvel
  - DC
  - Outro (especificar)
- **Categoria:**
  - HQ
  - Livro
  - Outro (especificar)

### Lista de Itens Planejados

Após adicionar itens, eles aparecem na lista abaixo do formulário.

**Para cada item você pode:**
- 🔄 **Marcar Comprado:** Move para comprados
- ✏️ **Editar:** Alterar dados do item
- 🗑️ **Excluir:** Remover item permanentemente

---

## 4. ABA ACOMPANHAMENTO

Para items que você **já comprou e tem em casa**.

### Formulário de Adição

**Campo Nome:** Nome do item (obrigatório)

**Campo Categoria:**
- **HQ:** Quadrinho/HQ
- **Livro:** Livro/Romance

**Se escolher HQ:**
- **Personagem:** Nome do personagem principal
- **Marca:** Marvel / DC / Outro

**Se escolher Livro:**
- **Marca/Série:** Nome da série, autor ou marca (ex: Senhor dos Anéis, Harry Potter)

### Status de Leitura

Cada item pode estar:
- **Lido:** Você já leu/leu completamente
- **Não Lido:** Ainda não leu ou está lendo

### Funcionalidades

- 📖 **Marcar Lido/Não Lido:** Altera o status
- ✏️ **Editar:** Modifica informações
- 🗑️ **Excluir:** Remove item

> **Importante:** Quando você marca um item como "Comprado" na aba Planejamento, ele não muda automaticamente para Acompanhamento. Você precisa adicioná-lo manualmente na aba Acompanhamento.

---

## 5. DASHBOARDS

Disponível nas abas Planejamento e Acompanhamento.

### No Planejamento

**Gráfico de Barras:**
- Quantidade de itens por marca (Marvel, DC, etc)

**Gráfico de Pizza:**
- Proporção entre comprados e não comprados
- Cores: Verde (comprado), Vermelho (não comprado)

**Gráfico de Linhas:**
- Valor total investido por marca

### No Acompanhamento

**Gráfico de Barras:**
- Quantidade de itens por marca

**Gráfico de Pizza:**
- Proporção entre lidos e não lidos
- Cores: Verde (lido), Vermelho (não lido)

**Gráfico de Linhas:**
- Distribuição de quantidade por marca

---

## 6. LISTAS

Exibe todos os itens em formato de tabela.

**Recursos:**
- 🔍 **Pesquisa:** Digite para filtrar itens
- 📋 **Filtros:** Filtre por marca, categoria, status
- 📄 **Paginação:** Navega entre páginas

**Ações:**
- 🗑️ **Excluir:** Remove o item

---

## 7. ABA DADOS PREEXISTENTES

Para gerenciar backups e importações.

### Card de Estatísticas
Mostra o total de itens no site (Planejamento + Acompanhamento).

### Botão "Copiar Todos os Dados"
- Copia todos os seus dados em formato JSON
- Salve em um arquivo de texto como backup
- Útil para transferir dados entre computadores

**Exemplo de uso:**
1. Clique em "Copiar Todos os Dados"
2. Abra um editor de texto (Bloco de Notas, Word, etc)
3. Cole os dados (Ctrl+V)
4. Salve o arquivo com nome descritivo (ex: `backup_20260119.json`)

### Botão "Colar Dados"
- Abre um campo para colar dados previamente copiados
- Restaura todos os dados do backup
- **Aviso:** Substitui todos os dados atuais

**Como usar:**
1. Clique em "Colar Dados"
2. Abra seu arquivo de backup
3. Copie todo o conteúdo
4. Cole no campo da aplicação
5. Clique em "Colar"

### Botão "Imprimir"
- Gera um relatório formatado com todos os dados
- Inclui tabelas e gráficos
- Pronto para imprimir em PDF
- Contém: resumo, estatísticas, itens planejados e acompanhados

**Como usar:**
1. Clique em "Imprimir"
2. Uma nova aba abre com o relatório
3. Use Ctrl+P para abrir impressora
4. Escolha "Salvar como PDF" para guardar digitalmente
5. Ou imprima diretamente

---

## 8. ABA CONFIGURAÇÕES

Para alterar seus dados pessoais ou sair.

### Editar Informações
- **Nome:** Seu nome completo
- **Data de Aniversário:** Data de nascimento

Após editar, clique em **"Salvar Alterações"**.

### Botão Sair
- **Aviso:** Ao clicar, você será solicitado a confirmar
- Ao confirmar, **TODOS OS DADOS SERÃO DELETADOS**
- A aplicação volta para a tela de login
- Você pode criar nova conta com outro nome

> **Cuidado:** Antes de clicar em "Sair", faça um backup dos seus dados usando "Copiar Todos os Dados"!

---

## 9. NAVEGAÇÃO

### Barra de Navegação Fixa (Topo)
Sempre visível com:
- **Planejador** (Logo/Título)
- **Botões de Abas:**
  - Início
  - Planejamento
  - Acompanhamento
  - Dados Preexistentes
  - Configurações

**Como navegar:**
- Clique em qualquer botão para ir para essa aba
- O botão ativo fica destacado em branco

---

## 10. DICAS E TRUQUES

### Organização
- Use nomes descritivos: "Homem-Aranha Vol. 1" ao invés de "Livro"
- Especifique marcas customizadas consistentemente: sempre "Editora X" e não "Editora X" e "X"

### Backup Regular
- Copie seus dados toda semana
- Mantenha múltiplos backups em datas diferentes
- Salve em nuvem (Google Drive, OneDrive) para segurança

### Uso de Calendário
- Planeje compras futuras marcando no calendário
- Use a data de lançamento para HQs/Livros
- Acompanhe promoções e Black Fridays

### Acompanhamento
- Registre itens assim que adquirir
- Atualize o status de leitura regularmente
- Use as marcas customizadas para coleções especiais

### Impressão
- Imprima regularmente para manter registros físicos
- Use para referência em lojas
- Compartilhe com colecionadores

---

## 11. TROUBLESHOOTING

### Os dados desapareceram!
- Verifique se você tem um backup salvo
- Tente usar "Colar Dados" com seu backup
- Se perdeu tudo, reinicie com uma nova conta

### O site está lento
- Limpe cache: Ctrl+Shift+Delete (Chrome)
- Feche outras abas
- Reinicie o navegador

### As fotos não aparecem no calendário
- Verifique se a URL da imagem é válida
- Imagens de links externos podem não funcionar
- Tente fazer upload de arquivo local ao invés

### Login não funciona
- Certifique-se de preencher todos os campos
- A data deve estar em formato AAAA-MM-DD
- Limpe cookies do navegador

### Erro ao fazer backup
- Copie manualmente do console (F12 > Console > localStorage)
- Tente em outro navegador
- Salve em arquivo de texto puro (não Word)

---

## 12. COMPATIBILIDADE

✓ **Funciona em:**
- Chrome/Chromium
- Firefox
- Safari
- Edge
- Opera
- Navegadores Mobile

✓ **Funciona offline** após primeiro acesso

---

## 13. PRIVACIDADE E SEGURANÇA

- ✅ Nenhum servidor externo
- ✅ Dados apenas no seu navegador
- ✅ Não coletamos informações pessoais
- ⚠️ Compartilhar computador = compartilhar dados
- ⚠️ Limpar cache pode deletar dados

---

## 14. CONTATO E FEEDBACK

Se encontrar bugs ou tiver sugestões, você pode:
- Editar diretamente os arquivos HTML/CSS/JS
- Fazer um fork do projeto
- Criar um relatório de bug

---

**Última atualização:** 19 de Janeiro de 2026

Aproveite seu planejamento e bom colecionismo!
