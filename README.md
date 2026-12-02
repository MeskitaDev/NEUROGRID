# NEUROGRID // OS v2.077

> **Portal interativo e ecossistema web inspirado no universo Cyberpunk, desenvolvido para a disciplina de Desenvolvimento de Interfaces do Centro Universitário de Brasília (CEUB).**

https://meskitadev.github.io/NEUROGRID/index.html
---

## Sobre o Projeto

O **NEUROGRID** simula o terminal neural de um operador (*Netrunner*) conectado à rede clandestina de Night City. Mais do que uma página estática temática, a plataforma reúne simulação de compatibilidade cibernética, gestão de créditos persistente no navegador, telemetria de hardware em tempo real, central de notícias filtrável e estação de rádio integrada.

O projeto foi construído inteiramente com **tecnologias web nativas (Vanilla Stack)**, priorizando arquitetura semântica, responsividade, contraste acessível (WCAG) e identidade visual HUD/Cyberpunk.

---

## Módulos e Funcionalidades

### `01. GRID` (`index.html`) — Central de Comando & Terminal HUD
* **Terminal Interativo `HELLO_WORLD //`:** Exibe rastreamento óptico das coordenadas do cursor (`X / Y`) em tempo real, relógio digital com centésimos de segundo, leitura da resolução da viewport, nível real de bateria do dispositivo (via *Battery Status API*) e latência simulada da rede.
* **Diretório de Módulos:** Cards interativos de prévia para navegação rápida entre todas as áreas do sistema.
* **Arquivo Histórico Cyberpunk:** Carrossel com obras fundamentais do gênero (incluindo *Akira*, *Blade Runner*, *Cyberpunk: Edgerunners* e *Stray*).

### `02. CYBERWARE` (`cyberware.html`) — Catálogo & Simulador de Ciberpsicose
* **Catálogo de 18 Implantes:** Próteses, sistemas neurais, ópticas e bioimplantes divididos por categorias e níveis de raridade (*Comum*, *Militar*, *Protótipo*).
* **Economia Persistente (`localStorage`):** O operador inicia com **148.500 ₵**; ao equipar ou remover implantes, o saldo é atualizado e sincronizado automaticamente no cabeçalho de todas as páginas.
* **Medidor de Estabilidade Sináptica:** Cada implante consome pontos de capacidade neural. O painel monitora o risco de **ciberpsicose** em tempo real, alterando alertas visuais e bloqueando instalações que ultrapassem o limite seguro de `100 PSY`.

### `03. CITY` (`city.html`) — Rede de Informação N54 News
* **Ticker de Urgência:** Letreiro contínuo com boletins ao vivo.
* **12 Transmissões Ricas:** Matérias divididas entre **Mundo Real** (atualizações de *Cyberpunk 2077*, *Projeto Orion* e *Edgerunners 2*) e **Night City / Lore** (ocorrências da NCPD/MaxTac, vazamentos corporativos e mercado negro).
* **Filtros Dinâmicos & Modal de Leitura:** Filtragem instantânea por categoria e janela modal interativa para leitura completa das matérias.

### `04. FREQUÊNCIA` (`musica.html`) — Pirate Radio Deck
* **Sintonizador de Estações:** Troca dinâmica de frequências (*98.7 NEUROGRID Station*, *107.3 Morro Rock* e *88.9 Synthwave Grid*) sem recarregar a página.
* **Player Spotify Integrado:** Incorporação oficial em tema escuro para reprodução contínua das playlists.

### `05. OPERADOR` (`profile.html`) — Credencial & Dossiê Dev
* **Emissão de Crachá Neural:** Cadastro personalizado de operador (codinome, distrito e classe) salvo localmente no navegador.
* **Dossiê `MESKITA_DEV`:** Ficha técnica do desenvolvedor com stack tecnológica e links de repositório.

---

## Tecnologias Utilizadas

* **HTML5 Semântico:** Estruturação acessível com atributos ARIA e organização modular.
* **CSS3 Moderno:** Design tokens centralizados via variáveis no `:root`, Grid Layout, Flexbox, animações `@keyframes`, `backdrop-filter` e recortes geométricos com `clip-path`.
* **JavaScript (ES6+ Vanilla):** Manipulação de DOM, delegação de eventos, `localStorage` para persistência de estado entre páginas e APIs nativas do navegador.
