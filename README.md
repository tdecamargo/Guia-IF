# Guia IF

> Portal educacional e simulador interativo de Independência Financeira (IF) com foco em juros compostos, regra dos 4%, comparação de cenários e projeção de evolução patrimonial — hospedado diretamente no **GitHub Pages** e construído com **HTML, CSS e JavaScript puro (vanilla)**.

[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-0f4c81.svg)](LICENSE)
[![Stack](https://img.shields.io/badge/stack-HTML%20%7C%20CSS%20%7C%20JS-107c41.svg)](#arquitetura-e-decis%C3%B5es-t%C3%A9cnicas)
[![GitHub Pages](https://img.shields.io/badge/online-GitHub%20Pages-0f4c81.svg)](#acesso-online-github-pages)

## Acesso online (GitHub Pages)

O projeto é um site estático 100% *client-side*, publicado diretamente via **GitHub Pages**:

🔗 **Acesse o simulador:** `https://tdecamargo.github.io/Guia-IF/`

### Como ativar ou atualizar a publicação no GitHub Pages

1. Acesse o repositório `guia-if` no GitHub e vá em **Settings > Pages**.
2. Em **Build and deployment > Source**, mantenha **Deploy from a branch**.
3. Em **Branch**, selecione `main` e a pasta `/ (root)`, depois clique em **Save**.
4. A cada alteração enviada para a branch `main`, o GitHub Pages atualiza o portal automaticamente.

## Visão geral

O **Guia IF** reúne uma calculadora financeira de longo prazo e uma trilha de educação financeira pensada para o contexto brasileiro. Todo o cálculo roda localmente no navegador do usuário, sem coleta de dados, sem backend e sem dependências externas.

## Funcionalidades

| Módulo | Arquivo(s) | O que entrega |
| :--- | :--- | :--- |
| **Simulador interativo** | `index.html`, `script.js` | Controles sincronizados (*range* + numérico) para patrimônio inicial, aporte mensal, taxa real anual, período e renda mensal desejada; KPIs de total acumulado, aportes, juros, ponto de virada, barra de progresso (regra dos 4%), composição visual e tabela ano a ano. |
| **Comparador de cenários** | `index.html`, `script.js` | Permite salvar **Simulação A** e **Simulação B** e comparar variáveis, saldo final e juros lado a lado. |
| **Guia de estudos** | `aprenda.html` | Conteúdo estruturado sobre juros compostos, estudo Trinity / regra dos 4%, reserva de emergência, inflação, renda fixa vs. variável, dividendos vs. venda de cotas, rebalanceamento, custos e psicologia de mercado. |
| **Central de dúvidas** | `faq.html` | Perguntas frequentes interativas (`<details>`/`<summary>`) com marcação estruturada `FAQPage` em JSON-LD. |
| **Institucional e legal** | `sobre.html`, `termos.html` | Missão, transparência, isenção de responsabilidade e referência à licença MIT. |

## Arquitetura e decisões técnicas

* **Taxa mensal equivalente:** o motor de cálculo converte a taxa real anual em taxa efetiva mensal via $(1 + i_{\text{aa}})^{1/12} - 1$, evitando aproximações lineares.
* **Ponto de virada:** identifica o primeiro mês em que os juros gerados no período superam o aporte mensal, exibindo o ano correspondente.
* **Design system financeiro:** `style.css` centraliza tokens em CSS Custom Properties (`--accent-blue`, `--accent-green`, `--accent-gold`, superfícies e tipografia tabular `tabular-nums`), com layout responsivo para desktop e mobile.
* **SEO e dados estruturados:** inclui metadados Open Graph e schemas `SoftwareApplication` (`index.html`) e `FAQPage` (`faq.html`), prontos para indexação na web.

## Estrutura do repositório

```text
guia-if/
├── index.html      # Simulador, dashboard, comparador e tabela anual
├── aprenda.html    # Guia definitivo de Independência Financeira
├── faq.html        # Perguntas frequentes com JSON-LD
├── sobre.html      # Apresentação do projeto e disclaimer
├── termos.html     # Termos de uso e licença
├── style.css       # Estilos, tokens e responsividade
├── script.js       # Estado, bindings, cálculo e comparador
├── LICENSE         # Licença MIT
└── README.md       # Documentação do projeto

Aviso de isenção
Este portal tem fins exclusivamente educativos e ilustrativos. Projeções, métricas e artigos não constituem recomendação de investimento, consultoria financeira, jurídica ou fiscal, nem garantem rentabilidade futura.

Licença
Este projeto está licenciado sob a Licença MIT. Consulte o arquivo LICENSE para mais detalhes.