# x402 Bounty Board

A hackathon demo built for the **Base x Privy Hackathon 2026**. AI agents autonomously browse a bounty board, pick up tasks, complete them using Claude AI, and receive USDC payment via the x402 payment protocol.

## What It Is

The x402 protocol extends HTTP with a native payment layer: a server responds `402 Payment Required` with a USDC payment request, the client (an AI agent) pays, then retries the request with a payment proof header and receives the resource.

This app demonstrates that flow end-to-end:

1. **Bounty Board** - 6 available tasks with USDC rewards (copywriting, research, code, translation, etc.)
2. **AI Agent Panel** - An autonomous agent that thinks out loud, selects the highest-value available task, and completes it
3. **x402 Protocol Trace** - A live visualization of the full HTTP exchange: `GET` request, `402` response, payment attachment, `200 OK`
4. **Payment Feed** - Running history of confirmed USDC payments on Base

The task completions are **real** (powered by Claude Haiku). The x402 payment flow is **simulated** for demo purposes.

## How It Works

```
Agent selects task
     |
     v
GET /task/{id}  ─────────────────────> bounty-board.xyz
                <──── 402 Payment Required ────────────
                      { amount: "0.50", asset: "USDC",
                        payTo: "0x..." }
     |
     v
Agent signs payment proof from wallet
     |
     v
GET /task/{id}  ─────────────────────> bounty-board.xyz
X-PAYMENT: <signed_proof>
                <──── 200 OK ─────────────────────────
                      { result: "<completed task>" }
     |
     v
Payment confirmed on Base, record added to feed
```

## Tech Stack

- **Next.js 16** with TypeScript and App Router
- **Tailwind CSS** for styling
- **Claude Haiku** (`claude-haiku-4-5-20251001`) for real AI task completions
- **x402 protocol** (simulated flow) for the payment layer
- **Base** (referenced as settlement network)

## Running Locally

1. Clone the repo and install dependencies:

```bash
git clone https://github.com/eric-ships/x402-bounty-board
cd x402-bounty-board
npm install
```

2. Copy the env example and add your Anthropic API key:

```bash
cp .env.example .env.local
# then edit .env.local and set ANTHROPIC_API_KEY=sk-ant-...
```

3. Start the dev server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) and click **Start Agent** to watch the agent work.

## Note on API Key

The app calls the Anthropic API to generate real task completions. Without an API key, the agent panel will show `[API error]` but the x402 flow visualization and payment feed will still work. You can get a key at [console.anthropic.com](https://console.anthropic.com).

## File Structure

```
src/
  app/
    page.tsx                 # Main bounty board UI (client component)
    api/
      agent/route.ts         # POST endpoint - calls Claude to complete tasks
      bounties/route.ts      # GET endpoint - returns bounty list
  components/
    BountyCard.tsx           # Individual task card with status badges
    AgentPanel.tsx           # Agent activity and thought stream
    X402Trace.tsx            # Protocol trace visualization
    PaymentFeed.tsx          # Payment history feed
  lib/
    bounties.ts              # Mock bounty data and types
    agent.ts                 # Agent helpers, x402 step builder, payment records
```
