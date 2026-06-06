import Anthropic from '@anthropic-ai/sdk';
import { getBountyById } from '@/lib/bounties';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: Request) {
  try {
    const { bountyId } = await request.json();

    const bounty = getBountyById(bountyId);
    if (!bounty) {
      return Response.json({ error: 'Bounty not found' }, { status: 404 });
    }

    const systemPrompt = `You are an autonomous AI agent participating in an x402 bounty board.
You complete tasks and receive USDC payment via the x402 protocol.
Be concise, professional, and deliver high-quality work.
Do not mention that you are Claude or any specific model.`;

    const userPrompt = `Complete this bounty task and return ONLY the deliverable output (no preamble, no "here is your result"):

Task: ${bounty.title}
Instructions: ${bounty.description}`;

    const response = await client.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 512,
      messages: [{ role: 'user', content: userPrompt }],
      system: systemPrompt,
    });

    const content = response.content[0];
    if (content.type !== 'text') {
      return Response.json({ error: 'Unexpected response type' }, { status: 500 });
    }

    return Response.json({
      bountyId,
      result: content.text,
      model: 'claude-haiku-4-5-20251001',
      inputTokens: response.usage.input_tokens,
      outputTokens: response.usage.output_tokens,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return Response.json({ error: message }, { status: 500 });
  }
}
