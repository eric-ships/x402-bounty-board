import { BOUNTIES } from '@/lib/bounties';

export async function GET() {
  return Response.json({ bounties: BOUNTIES });
}
