# AEROS Chat Interface — Gemini-Powered Chat UI

A visually striking AI chat interface featuring animated agent cards, atmospheric lightning effects, and a central brain graphic. Built as the front-end UI shell for the AEROS / ARA M5 multi-agent system. Use it as an embeddable chat UI, a landing-page hero, or a template for AI product interfaces.

## What It Is

The interface renders a dark-themed chat shell with:
- A central **ARA M5 brain graphic** with glowing cyan text overlay
- Four **agent cards** positioned around the brain: MANUS (Tactical Automation), GENSPARK (Creative Generation), ABACUS (Browser Simulation), MINIMAX (Optimization Logic)
- Animated **lightning bolts** firing between the brain and each agent card
- Randomized **atmospheric background lightning** for ambient energy effect
- **Suggestion cards** with pre-set prompts to populate the input box
- A fixed **chat input bar** at the bottom with mic and send buttons
- Tagline: *"Stop Doing. Start Living"* — animated glow pulse

The send/mic handlers are wired to state but the AI backend call is left as a stub — integrate your own API call in `handleSend()`.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + Vite 6 |
| Language | TypeScript |
| Styling | Tailwind CSS 3 |
| Animation | Framer Motion 12 |
| Icons | Lucide React |
| UI Components | shadcn/ui (Radix UI) |
| Package Manager | pnpm |

## Setup

### Prerequisites

- Node.js 18+
- pnpm (`npm install -g pnpm`)

### Install and run

```bash
pnpm install
pnpm dev
```

Open `http://localhost:5173` in your browser.

### Environment Variables

The current interface is a UI shell with no backend calls. To wire up Gemini or another AI API, add your key:

```env
VITE_GEMINI_API_KEY=your-gemini-api-key
```

Then update `handleSend()` in `src/components/ChatInterface.tsx` to call the Gemini API using the key via `import.meta.env.VITE_GEMINI_API_KEY`.

## Build

```bash
pnpm build        # outputs to dist/
pnpm preview      # serve the production build locally
```

## Key Files

| File | Purpose |
|------|---------|
| `src/components/ChatInterface.tsx` | Main UI component — brain, agents, lightning, input bar |
| `src/App.tsx` | Root app wrapper |
| `public/aeros-brain-graphic.png` | Brain image displayed at center |

## Use Cases

- Embed as the chat UI for any AI agent or chatbot
- Use as a hero section for an AI product landing page
- Template for building custom multi-agent visualization interfaces
- Deploy standalone as the AEROS / ARA M5 front-end
