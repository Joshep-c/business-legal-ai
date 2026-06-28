# Business & Legal AI

SaaS de orientación legal y empresarial con inteligencia artificial para empresas latinoamericanas.

## Stack

- **Framework**: Next.js 16.2.9 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI**: shadcn/ui (radix-nova)
- **Package Manager**: pnpm
- **AI**: NVIDIA NIM (Llama 3.1 8B Instruct)

## Categorías

| Categoría  | Descripción                              |
| ---------- | ---------------------------------------- |
| Servicios  | Planes, precios y suscripciones          |
| Legal      | Contratos, cobranza, laboral, tributario |
| Trámites   | RUC, licencias, registro de marca        |
| Eventos    | Talleres, webinars, capacitaciones       |
| Cotizar    | Solicitud de cotización personalizada    |
| Asesor     | Derivación a asesor especializado        |

Estados de consulta: `nuevo`, `respondido`, `derivado`

## Empezar

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # producción
pnpm lint       # ESLint
pnpm tsc --noEmit # TypeScript check
```

## Variables de Entorno

```env
NVIDIA_API_KEY=   # https://build.nvidia.com
NVIDIA_MODEL=     # meta/llama-3.1-8b-instruct (default)
```

## Arquitectura

```
src/
├── app/
│   ├── api/chat/     → POST /api/chat (consulta → clasificación → IA → respuesta)
│   ├── api/metrics/  → GET  /api/metrics (dashboard)
│   ├── api/status/   → PATCH /api/status (cambiar estado)
│   ├── chat/         → Página de consulta
│   ├── admin/        → Dashboard administrativo
│   └── page.tsx      → Landing page
├── components/
│   ├── chat/         → ChatBot, UserForm, ChatMessage
│   ├── dashboard/    → MetricCard, CategoryChart, ConsultTable
│   ├── landing/      → Hero, CategoryGrid
│   ├── shared/       → StatusBadge
│   └── ui/           → shadcn/ui components
├── hooks/            → useChat
├── lib/              → ai, classifier, contexts, data, responses, utils
├── types/            → Category, Consultation, ChatPayload, etc.
└── data/             → consultations.json (persistencia local)
```

### Flujo de una consulta

1. Usuario completa formulario (nombre, contacto, empresa, tipo)
2. Selecciona categoría (o usa la predeterminada)
3. Envía consulta de texto → `POST /api/chat`
4. `classifier.ts` analiza keywords y asigna categoría final + flag de derivación
5. `ai.ts` inyecta el contexto RAG de la categoría en el system prompt
6. Se llama a NVIDIA NIM (o fallback a respuesta estática)
7. Si hay flag de derivación, se responde con protocolo y estado = `derivado`
8. Consulta persistida en `consultations.json`

## Licencia

Uso interno.
