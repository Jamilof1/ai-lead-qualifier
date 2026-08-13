import { useMemo, useState } from 'react';
import { formatLeadBrief, qualifyLead, type LeadInput } from './domain/qualifyLead';
import AiMode from './AiMode';

const emptyLead: LeadInput = {
  company: '', contact: '', industry: '', teamSize: '', monthlyLeads: '', pain: '', budget: '15', urgency: '10', authority: '10', systems: '',
};

const sampleLead: LeadInput = {
  company: 'Northstar Advisory', contact: 'Maya Chen · Growth Director', industry: 'B2B professional services', teamSize: '24', monthlyLeads: '140',
  pain: 'Inbound requests arrive through email, forms, and referrals. The sales team manually qualifies every request, causing slow follow-up and inconsistent handoffs.',
  budget: '25', urgency: '20', authority: '20', systems: 'HubSpot, Gmail, Calendly',
};

const questions = [
  { key: 'company', label: 'Company', placeholder: 'e.g. Northstar Advisory' },
  { key: 'contact', label: 'Contact & role', placeholder: 'e.g. Maya Chen · Growth Director' },
  { key: 'industry', label: 'Industry', placeholder: 'e.g. B2B professional services' },
  { key: 'teamSize', label: 'Team size', placeholder: 'e.g. 24' },
  { key: 'monthlyLeads', label: 'Monthly lead volume', placeholder: 'e.g. 140' },
  { key: 'systems', label: 'Current systems', placeholder: 'e.g. HubSpot, Gmail, Calendly' },
] as const;

function App() {
  const [lead, setLead] = useState<LeadInput>(emptyLead);
  const [copied, setCopied] = useState(false);
  const result = useMemo(() => qualifyLead(lead), [lead]);
  const set = (key: keyof LeadInput, value: string) => setLead((current) => ({ ...current, [key]: value }));
  const completeness = Math.round((Object.values(lead).filter((item) => item.trim()).length / Object.keys(lead).length) * 100);

  async function copyBrief() {
    await navigator.clipboard.writeText(formatLeadBrief(lead, result));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }

  function downloadBrief() {
    const blob = new Blob([formatLeadBrief(lead, result)], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${lead.company.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'lead'}-qualification.md`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Signal home"><span>S/</span> SIGNAL</a>
        <p>AI Lead Qualifier <i>02</i></p>
        <span className="privacy"><b /> Local-only workspace</span>
      </header>

      <section className="intro" id="top">
        <div className="eyebrow"><span>Automation Lab</span><span>Sales intelligence</span></div>
        <h1>Find the signal<br />before the call.</h1>
        <div className="intro-aside">
          <p>Turn a prospect conversation into a clear, explainable fit assessment—and the right next move.</p>
          <button className="text-button" onClick={() => setLead(sampleLead)}>Load a qualified lead <span>↘</span></button>
        </div>
      </section>

        <AiMode app="ai-lead-qualifier" payload={{ lead, localResult: result }} label="Review lead with AI" />

        <section className="desk" aria-label="Lead qualification workspace">
        <div className="intake">
          <div className="panel-heading">
            <div><span className="number">01</span><h2>Prospect context</h2></div>
            <span>{completeness}% complete</span>
          </div>
          <div className="progress"><i style={{ width: `${completeness}%` }} /></div>
          <div className="field-grid">
            {questions.map((question) => (
              <label key={question.key}>
                <span>{question.label}</span>
                <input value={lead[question.key]} onChange={(event) => set(question.key, event.target.value)} placeholder={question.placeholder} />
              </label>
            ))}
          </div>
          <label className="pain-field">
            <span>What is slowing the business down?</span>
            <textarea value={lead.pain} onChange={(event) => set('pain', event.target.value)} placeholder="Describe the current workflow, friction, and business impact…" />
            <small>{lead.pain.length} characters · specificity improves the signal</small>
          </label>
          <div className="selectors">
            <label><span>Budget readiness</span><select value={lead.budget} onChange={(e) => set('budget', e.target.value)}><option value="5">Exploring</option><option value="15">Budget range known</option><option value="25">Budget approved</option></select></label>
            <label><span>Timing</span><select value={lead.urgency} onChange={(e) => set('urgency', e.target.value)}><option value="5">Later this year</option><option value="10">This quarter</option><option value="20">Within 30 days</option></select></label>
            <label><span>Decision access</span><select value={lead.authority} onChange={(e) => set('authority', e.target.value)}><option value="5">Researcher</option><option value="10">Influencer</option><option value="20">Decision-maker</option></select></label>
          </div>
        </div>

        <aside className="result" aria-live="polite">
          <div className="result-top"><span className="number">02</span><span>Live qualification</span><span className={`tier tier-${result.tier.toLowerCase()}`}>{result.tier}</span></div>
          <div className="score-wrap">
            <div className="score"><strong>{result.score}</strong><span>/100</span></div>
            <div><p>FIT CONFIDENCE</p><h2>{lead.company || 'Untitled opportunity'}</h2></div>
          </div>
          <div className="signal-list">
            {result.signals.map((signal) => (
              <div className="signal" key={signal.label}>
                <div><span>{signal.label}</span><b>{signal.points}/{signal.max}</b></div>
                <div className="signal-bar"><i style={{ width: `${(signal.points / signal.max) * 100}%` }} /></div>
                <small>{signal.note}</small>
              </div>
            ))}
          </div>
          <div className="next-action"><span>Recommended next action</span><p>{result.nextAction}</p></div>
          <div className="actions">
            <button className="primary" onClick={copyBrief}>{copied ? 'Brief copied' : 'Copy brief'}</button>
            <button className="secondary" onClick={downloadBrief}>Export .md</button>
            <button className="reset" onClick={() => setLead(emptyLead)}>Reset</button>
          </div>
          <p className="disclaimer">Decision support, not an automatic rejection system. Every score is visible and should be reviewed by a person.</p>
        </aside>
      </section>

      <footer><span>Designed & built by Jamil Darwish</span><span>Transparent rules · No data uploaded</span></footer>
    </main>
  );
}

export default App;
