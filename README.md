# Apuração Carnaval Rio — Grupo Especial

Painel interativo e em tempo real para acompanhar a apuração das notas do Carnaval carioca, inspirado na experiência visual de apurações eleitorais (TSE/Pandora).

## 🚀 Arquitetura e Stack

- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, Recharts.
- **Backend:** Rotas de API no Next.js (Serverless).
- **Banco de Dados:** Upstash Redis (para persistência das notas, chat em tempo real e histórico de anos anteriores).
- **Autenticação:** Painel do operador (senha única via cookie) e Chat ao Vivo (NextAuth/Google ou apelido).
- **Testes:** Vitest (Foco na regra de desempate em cascata e cálculo de notas).

## 🗂 Estrutura do Projeto

- `/src/app`: Rotas e páginas (Público em `/edicao/[ano]`, Operador em `/operador`).
- `/src/components`: Componentes React (divididos entre `publico`, `operador` e `ui`).
- `/src/lib`: Regras de negócio (cálculo, banco de dados, autenticação).
- `/fixtures`: Arquivos de teste (ex: planilha `RJ_2026.xlsx`).
- `/scripts`: Scripts de automação (importação de planilhas, seed do banco).

## 🛠 Como rodar localmente

1. Clone o repositório.
2. Crie um arquivo `.env` baseado no `.env.example`.
3. Instale as dependências:
   ```bash
   npm install