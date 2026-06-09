# Leishmaniose Visceral Canina — Site do TCC

Site institucional e acadêmico baseado no Trabalho de Conclusão de Curso em
Medicina Veterinária **“Leishmaniose Visceral Canina: Relato de Caso”**, de
Rafaela da Silva Soares (Universidade Estácio de Sá, 2026).

Apresenta a fundamentação teórica da doença, a metodologia, o **relato de caso em
ordem cronológica** da paciente (cadela Labrador acompanhada por ~5 anos), todas
as **14 figuras** e os **15 anexos** (exames laboratoriais) do trabalho.

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** — tema em tons pastéis, sem gradientes
- **shadcn/ui** — componentes (Button, Card, Badge, Dialog, Tabs, Accordion) sobre Radix UI
- **Zustand** — estado global (lightbox de imagens, seção ativa, menu mobile)
- **Zod** — validação dos dados estruturados (figuras, anexos, linha do tempo)
- **lucide-react** — ícones

## Como rodar

```bash
pnpm install
pnpm run dev      # http://localhost:3000
pnpm run build    # build de produção
pnpm run lint     # ESLint
```

## Estrutura

```
src/
├─ app/                  # layout, page e estilos globais (tema pastel)
├─ components/
│  ├─ ui/                # componentes shadcn (Radix + Tailwind)
│  ├─ sections/          # seções da página (hero, cronologia, galerias, etc.)
│  ├─ lightbox.tsx       # visualizador de imagens (Zustand)
│  ├─ zoom-image.tsx     # imagem clicável que abre o lightbox
│  └─ reveal.tsx         # animação de entrada (IntersectionObserver)
├─ data/                 # dados do TCC validados por Zod
│  ├─ figuras.ts         # 14 figuras
│  ├─ anexos.ts          # 15 exames laboratoriais
│  ├─ timeline.ts        # linha do tempo cronológica da paciente
│  ├─ conteudo.ts        # seções teóricas (introdução)
│  └─ referencias.ts     # 37 referências (ABNT)
├─ lib/schemas.ts        # schemas Zod
└─ stores/use-ui-store.ts# estado global (Zustand)

public/
├─ figuras/              # imagens das figuras 1–14
└─ anexos/               # scans dos exames (anexos 1–15)
```

## Seções do site

1. **Início** — capa com título, autoria e números do caso
2. **Resumo** — abstract e palavras-chave
3. **A doença** — fundamentação teórica (epidemiologia, etiologia, vetor, ciclo,
   diagnóstico, tratamento, etc.) com as figuras da literatura
4. **Metodologia**
5. **Relato de caso** — linha do tempo cronológica (2020–2025) da paciente Madona
6. **Figuras** — galeria das 14 figuras com filtros
7. **Exames** — galeria dos 15 anexos (laudos laboratoriais)
8. **Discussão** e considerações finais
9. **Referências** bibliográficas
