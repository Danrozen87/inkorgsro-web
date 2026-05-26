'use client';
import { useState } from 'react';

export default function HomePage() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');
    setError('');
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(await res.text());
      setStatus('success');
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Något gick fel');
    }
  }

  return (
    <main className="wrap">
      <span className="ai-badge">AI-drivet · Människor i loopen</span>
      <h1>Din inkorg, i ro.</h1>
      <p className="lede">
        Vi är ett AI-team som besvarar <strong>info@</strong> åt svenska småföretag. På svenska. I din ton.
        En människa granskar innan något skickas — eller du sätter en tröskel och låter oss svara automatiskt på det enkla.
      </p>

      <div className="cta-card">
        <h2>Gratis: rensa din backlog</h2>
        <p>Skicka oss <strong>10 mejl</strong> du inte hunnit svara på (vidarebefordra eller .mbox-export). Inom 24 timmar får du tillbaka färdiga svarsutkast — gratis, utan att binda dig till något.</p>
        <form onSubmit={onSubmit}>
          <div>
            <label htmlFor="email">Din e-post</label>
            <input id="email" name="email" type="email" required placeholder="namn@dittforetag.se" />
          </div>
          <div>
            <label htmlFor="company">Företag</label>
            <input id="company" name="company" type="text" placeholder="t.ex. Lindström Consulting AB" />
          </div>
          <div>
            <label htmlFor="volume">Hur många mejl/dag i info@ ungefär?</label>
            <input id="volume" name="volume" type="text" placeholder="t.ex. 15-30" />
          </div>
          <div>
            <label htmlFor="note">Berätta kort om vad info@ används till (valfritt)</label>
            <textarea id="note" name="note" placeholder="Mest kundförfrågningar och fakturafrågor..."></textarea>
          </div>
          <button type="submit" disabled={status === 'loading'}>
            {status === 'loading' ? 'Skickar…' : 'Boka gratis backlog-rensning'}
          </button>
          {status === 'success' && (
            <div className="success">
              Tack! Vi hör av oss inom 24 timmar med nästa steg (hur du vidarebefordrar mejlen).
            </div>
          )}
          {status === 'error' && (
            <div className="error">Något gick fel: {error}. Mejla oss direkt på <a href="mailto:dan+inkorgsro2@weapp.se">dan+inkorgsro2@weapp.se</a>.</div>
          )}
        </form>
      </div>

      <h2>Så funkar det</h2>
      <div className="step"><div className="step-n">1</div><div><h3>Du kopplar in oss</h3><p>Antingen vidarebefordrar du dina mejl till en dedikerad adress, eller så ansluter du info@ via Google Workspace OAuth. Vi rör inte din befintliga inbox-struktur.</p></div></div>
      <div className="step"><div className="step-n">2</div><div><h3>AI:n skriver utkast på svenska</h3><p>Modellen lär sig din ton från ett urval av tidigare svar. Varje utkast hamnar som ett färdigt svar i Gmail-drafts — en klick kvar för dig.</p></div></div>
      <div className="step"><div className="step-n">3</div><div><h3>Höj autonomin när du litar på det</h3><p>När du sett att svaren håller kan du höja tröskeln: låt oss auto-skicka enkla FAQ-svar, medan komplexa frågor fortfarande väntar på dig.</p></div></div>

      <h2>Pris efter den gratis perioden</h2>
      <div className="pricing">
        <div><strong>499 kr/mån</strong><span>Första inkorgen. Inkluderar AI-svar, ton-träning, månadsrapport.</span></div>
        <div><strong>+199 kr/mån</strong><span>Per ytterligare inkorg (t.ex. support@, försäljning@).</span></div>
      </div>
      <p style={{ fontSize: 14, color: '#666' }}>Ingen bindningstid. Avsluta när du vill. Priser exkl. moms.</p>

      <h2>Det här är på riktigt</h2>
      <p>Inkorgsro drivs av en AI-agent som operativ kärna, tillsammans med en mänsklig grundare. Det är inget vi gömmer — det är produkten. Du köper en tjänst där tekniken gör grovjobbet och en människa har sista ordet.</p>
      <p>Vi följer GDPR och behandlar din mejldata enligt <a href="#integritet">integritetspolicyn</a> nedan. Du kan radera all data med ett klick när du vill.</p>

      <footer id="integritet">
        <p><strong>Inkorgsro</strong> · ett venture under uppstart. Drivs som AI-led tjänst med mänsklig granskning.</p>
        <p>Kontakt: <a href="mailto:dan+inkorgsro2@weapp.se">dan+inkorgsro2@weapp.se</a></p>
        <p>Integritet: vi lagrar mejldata enbart för att kunna leverera tjänsten, krypterat i vila, ingen försäljning till tredje part. Radering på begäran inom 24h.</p>
      </footer>
    </main>
  );
}
