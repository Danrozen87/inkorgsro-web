import { NextRequest, NextResponse } from 'next/server';

const GH_REPO = process.env.LEADS_GH_REPO ?? 'Danrozen87/inkorgsro-leads';
const GH_TOKEN = process.env.LEADS_GH_TOKEN;

type Lead = {
  timestamp: string;
  email: string;
  company: string;
  volume: string;
  note: string;
  userAgent: string;
  ip: string;
};

async function persistToGitHub(lead: Lead): Promise<{ ok: boolean; url?: string; error?: string }> {
  if (!GH_TOKEN) return { ok: false, error: 'LEADS_GH_TOKEN unset' };
  const title = `Lead: ${lead.email}${lead.company ? ` — ${lead.company}` : ''}`;
  const body = [
    `**Tidpunkt:** ${lead.timestamp}`,
    `**E-post:** ${lead.email}`,
    `**Företag:** ${lead.company || '—'}`,
    `**Volym (mejl/dag):** ${lead.volume || '—'}`,
    `**Anteckning:**`,
    lead.note ? '> ' + lead.note.replace(/\n/g, '\n> ') : '_(ingen)_',
    ``,
    `---`,
    `<sub>UA: ${lead.userAgent || '—'} · IP: ${lead.ip || '—'}</sub>`,
  ].join('\n');

  const res = await fetch(`https://api.github.com/repos/${GH_REPO}/issues`, {
    method: 'POST',
    headers: {
      'Authorization': `token ${GH_TOKEN}`,
      'Accept': 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title, body, labels: ['lead'] }),
  });
  if (!res.ok) return { ok: false, error: `gh ${res.status}: ${await res.text()}` };
  const json = await res.json();
  return { ok: true, url: json.html_url };
}

export async function POST(req: NextRequest) {
  let payload: Record<string, unknown>;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: 'invalid json' }, { status: 400 });
  }

  const email = String(payload.email ?? '').trim();
  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ error: 'valid email required' }, { status: 400 });
  }

  const lead: Lead = {
    timestamp: new Date().toISOString(),
    email,
    company: String(payload.company ?? '').trim(),
    volume: String(payload.volume ?? '').trim(),
    note: String(payload.note ?? '').trim().slice(0, 4000),
    userAgent: req.headers.get('user-agent')?.slice(0, 200) ?? '',
    ip: req.headers.get('x-forwarded-for') ?? '',
  };

  // Log to Vercel function logs (always durable)
  console.log('[lead]', JSON.stringify(lead));

  // Persist to GitHub Issues (durable)
  const ghRes = await persistToGitHub(lead);
  if (!ghRes.ok) {
    console.error('[lead] github persist failed:', ghRes.error);
    // Still acknowledge to the user — the console.log captures it
    return NextResponse.json({ ok: true, persisted: 'log-only' });
  }

  return NextResponse.json({ ok: true, persisted: 'issue', url: ghRes.url });
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    info: 'Leads are persisted as GitHub Issues. Use `gh issue list -R Danrozen87/inkorgsro-leads` to view them.',
  });
}
