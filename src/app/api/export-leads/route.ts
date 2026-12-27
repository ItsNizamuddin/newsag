import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// Protected download: /api/export-leads?key=<LEADS_EXPORT_KEY>. Disabled when the env var is not set.
export async function GET(request: Request) {
  const expected = process.env.LEADS_EXPORT_KEY;
  const key = new URL(request.url).searchParams.get('key');
  if (!expected || key !== expected) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  try {
    const csvPath = path.join(process.cwd(), 'data', 'leads.csv');

    if (!fs.existsSync(csvPath)) {
      return new NextResponse('No leads collected yet.', { status: 404 });
    }

    const fileBuffer = fs.readFileSync(csvPath);

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="new_sag_doorstep_leads.csv"',
      },
    });
  } catch (error) {
    console.error('Export leads error:', error);
    return NextResponse.json({ error: 'Failed to export leads sheet' }, { status: 500 });
  }
}
