import { NextResponse } from 'next/server';
import { sampleSummary } from '../../../lib/sampleData';

export async function GET() {
  // MVP: demo data. Next step: replace this with Supabase, Google Sheets, n8n webhook, or iiko API data.
  return NextResponse.json(sampleSummary);
}
