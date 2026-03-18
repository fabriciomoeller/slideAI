# Apresentações — Datainfo

Repositório de apresentações interativas construídas com **Slidev**.

## Apresentações

### 1. POC Middleware — EME4

Prova de Conceito para infraestrutura de **Middleware** integrando o **EME4** (Manufatura) com sistemas externos (ERP Externo, IA, Dashboards).

- **Pasta:** `poc-middleware-slidev/`
- **Slides:** 13 slides com animações SVG interativas
- **Componentes Vue:** FlowNode, FlowDot, FlowBadge, FlowMsgStack, ScenarioFlow
- **Temas:** Kong/APISIX (API Gateway), NATS JetStream (mensageria), Load Balancing, Failover

```bash
cd poc-middleware-slidev
npm install && npm run dev
```

### 2. A Evolução da Inteligência Artificial

Apresentação sobre a história da IA — de 1950 a 2025 — com 14 slides animados.

- **Pasta:** `evolucao-ia-slidev/`
- **Slides:** 14 slides com v-motion animations
- **Componentes Vue:** EraBadge
- **Temas:** Timeline histórica, Deep Learning, Prompt Engineering, Grandes Modelos

```bash
cd evolucao-ia-slidev
npm install && npm run dev
```

Acesse `http://localhost:3030` após iniciar qualquer apresentação.

## Estrutura do Projeto

```
apresentacaoIA/
├── poc-middleware-slidev/         ← Apresentação POC Middleware
│   ├── slides.md                 ← Index principal
│   ├── slides/                   ← 13 slides individuais
│   ├── components/               ← 8 componentes Vue
│   ├── style.css                 ← CSS customizado (~870 linhas)
│   └── uno.config.ts             ← UnoCSS shortcuts
├── evolucao-ia-slidev/           ← Apresentação Evolução da IA
│   ├── slides.md                 ← Index principal
│   ├── slides/                   ← 13 slides individuais
│   ├── components/               ← EraBadge.vue
│   ├── style.css                 ← CSS customizado
│   └── uno.config.ts             ← UnoCSS shortcuts
├── documentacao/                 ← Registros detalhados de implementação
└── .claude/                      ← Skills e regras para IA
```

## Stack

| Componente | Tecnologia |
|---|---|
| Apresentações | Slidev + UnoCSS + Iconify |
| Animações | v-motion (Vue) + CSS keyframes (loops) |
| Ícones | Phosphor, Carbon, SVG Spinners |
| Paleta | Colorblind-friendly (sem verde/vermelho/laranja) |

## Documentação Técnica

Registros detalhados de cada implementação estão na pasta `documentacao/`.

---

*Atualizado em: 18/03/2026*
