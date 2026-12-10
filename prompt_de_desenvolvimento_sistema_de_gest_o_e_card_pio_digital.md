# Prompt de Desenvolvimento: Sistema de Gestão Gastronômica e Cardápio Digital

Atue como um Arquiteto de Software Sênior e Especialista em UI/UX. Desenvolva uma aplicação web responsiva (com foco principal em tablets para operação de salão e desktops/monitores para cozinha e gerência) para um restaurante de alta gastronomia. 

A aplicação deve ser construída utilizando as melhores práticas da plataforma **Antigravity**, garantindo alta performance, atualização de estado em tempo real e código limpo.

---

## 1. Identidade Visual e UI/UX
* **Paleta de Cores:** Sóbria, elegante e minimalista, transmitindo sofisticação gastronômica.
  * *Fundo Principal:* Cinza Carvão Profundo (`#121212`) ou Off-White Suave (`#F8F9FA`) — priorize o Dark Mode elegante para conforto visual em ambientes de salão com meia-luz.
  * *Superfícies/Cards:* Grafite Escuro (`#1E1E1E`) com bordas sutis (`#2C2C2C`).
  * *Cor de Destaque (Primária):* Dourado Fosco / Âmbar (`#C59B27`) ou Terracota Sofisticado (`#B85D43`).
  * *Tipografia:* Fontes serifadas elegantes para títulos e nomes de pratos (ex: *Playfair Display*) combinadas com fontes sans-serif limpas e legíveis para informações técnicas e preços (ex: *Inter* ou *Plus Jakarta Sans*).
* **Feedback Visual:** Transições suaves, micro-interações ao clicar nos botões e indicadores visuais claros de status (ex: *Pendente*, *Em Preparo*, *Pronto para Servir*).

---

## 2. Fluxo de Inicialização e Autenticação

### 2.1. Tela de Introdução (Splash Screen)
* **Logotipo:** Crie um logotipo vetorial (SVG) minimalista e sofisticado para o restaurante (ex: nome fictício *"AUREA Gastronomia"* com um ícone estilizado de folha/talher).
* **Animação:** O logotipo deve surgir no centro da tela com efeito de **Fade-In de 1 segundo**, permanecer visível brevemente (1.5s) e desaparecer com efeito de **Fade-Out de 1 segundo**, redirecionando automaticamente para a tela de login.

### 2.2. Tela de Login (Layout Split-Screen)
* **Lado Esquerdo (50%):** Fotografia gastronômica de alta resolução (ambiente do restaurante ou prato assinatura) com um overlay escuro sutil e uma frase de boas-vindas da casa.
* **Lado Direito (50%):** Formulário de login limpo (E-mail/ID e Senha) e uma seção destacada de **"Acesso Rápido (Modo Demonstração)"** com 4 botões de login instantâneo (1 clique) para testar os diferentes níveis de permissão:
  1. **Dono / Gerente:** Acesso total (Dashboard financeiro, métricas, gestão de cardápio, equipe e visão geral).
  2. **Caixa:** Acesso ao fechamento de contas, controle de mesas abertas, pagamentos e emissão de recibos.
  3. **Garçom:** Acesso direto à interface do Tablet (Cardápio do Dia, anotação de pedidos, envio para cozinha).
  4. **Cozinha (KDS - Kitchen Display System):** Acesso ao painel de produção em tempo real e fila de impressão.

---

## 3. Interface Principal do Garçom (Visão Tablet)

Esta é a tela principal utilizada pelo garçom ao abordar o cliente na mesa.

### 3.1. Cabeçalho Operacional (Header)
Deve conter informações essenciais para a operação dinâmica do salão:
* **Identidade do Restaurante:** Mini-logo e nome da casa.
* **Dados do Operador:** Nome e foto/avatar do garçom logado (ex: *"Garçom: Carlos Silva"*).
* **Informações em Tempo Real:** Relógio digital atualizado, data atual e turno (Almoço / Jantar).
* **Indicadores de Salão:** Resumo rápido (ex: *"Mesas Ativas: 8/20"* | *"Pedidos Prontos na Boqueta: 2"* com alerta visual).
* **Botão de Sair / Trocar Usuário.**

### 3.2. Vitrine de Pratos do Dia (Grid Principal)
* **Layout:** Uma seção destacada para os **"Pratos do Dia / Sugestões do Chef"** organizada obrigatoriamente em uma **linha com 4 colunas** (grid responsivo de 4 colunas no tablet em modo paisagem).
* **Card do Prato:** Cada coluna deve exibir uma fotografia de alta qualidade do prato, o nome do prato em destaque, uma tag sutil (ex: *Chef's Choice*, *Sem Glúten*) e o valor.

### 3.3. Modal / Drawer de Detalhes do Prato e Pedido
Ao clicar em qualquer prato da grade de 4 colunas, deve abrir uma janela detalhada (Modal elegante ou Drawer lateral) contendo:
* **Galeria/Foto Ampliada:** Imagem em alta definição do prato.
* **Ficha Técnica para Atendimento (Informações Úteis):**
  * Descrição sensorial do prato (para ajudar o garçom a "vender" o prato ao cliente).
  * **Ingredientes principais** e **Alertas de Alergênicos** (ex: *Contém glúten, lactose, frutos do mar*).
  * **Modo de Preparo / Ponto:** Resumo técnico (ex: *Cocção lenta por 6h*, *Servido ao ponto menos*) e tempo médio de preparo (ex: *25 min*).
  * Sugestão de harmonização (ex: *Vinho Cabernet Sauvignon*).
* **Controles do Pedido (Ação do Garçom):**
  * Seletor obrigatório do **Número da Mesa** (ex: Mesa 01 a 20) e opcionalmente identificação do cliente/cadeira.
  * Controle de **Quantidade** (`-` `1` `+`).
  * Campo de **Observações da Cozinha** (ex: *"Sem cebola"*, *"Ponto da carne: bem passado"*, *"Molho à parte"*).
  * Botão de destaque: **"Adicionar ao Pedido / Enviar para Cozinha"**.

---

## 4. Integração de Fluxo (Salão -> Dashboard -> Cozinha)

Ao confirmar o pedido no tablet do garçom, o sistema deve executar simultaneamente (em tempo real via estado global/reativo):
1. **Atualização no Dashboard Principal (Dono/Caixa):** O valor do pedido é somado à conta da respectiva mesa e atualizado nas métricas de faturamento do dia.
2. **Envio para o Painel da Cozinha (KDS):** O pedido aparece imediatamente na tela da cozinha com um alerta sonoro/visual discreto, exibindo: Número da Mesa, Nome do Garçom, Horário do Pedido, Cronômetro de tempo de espera, Prato, Quantidade e Observações em destaque.
3. **Simulação de Impressão Térmica:** Um botão ou modal no painel da cozinha (e opção automática no envio) que gera a visualização de uma **Comanda de Impressão Térmica (80mm)** formatada para a praça de preparo, com botão para imprimir (`window.print()`) ou marcar como *"Em Preparo"* / *"Pronto"*.

---

## 5. Requisitos Técnicos para Antigravity
* **Arquitetura:** Estruture o projeto de forma modular, separando claramente o gerenciamento de estado (Store de Pedidos, Mesas e Autenticação), componentes de UI e dados mockados ricos (imagens realistas via Unsplash ou placeholders de alta qualidade para os pratos).
* **Dados Iniciais (Seed):** Popule o sistema com pelo menos 4 a 8 pratos sofisticados (garantindo que os 4 principais apareçam na linha de 4 colunas do cardápio do dia), mesas já ocupadas para demonstração no Caixa/Dashboard e alguns pedidos em andamento na Cozinha.
* **Responsividade:** Garanta que a visualização de 4 colunas no tablet mantenha proporções perfeitas sem quebra de layout.