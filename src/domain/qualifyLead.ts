export type LeadInput = {
  company: string;
  contact: string;
  industry: string;
  teamSize: string;
  monthlyLeads: string;
  pain: string;
  budget: string;
  urgency: string;
  authority: string;
  systems: string;
};

export type ScoreSignal = {
  label: string;
  points: number;
  max: number;
  note: string;
};

export type Qualification = {
  score: number;
  tier: 'Priority' | 'Develop' | 'Nurture';
  nextAction: string;
  signals: ScoreSignal[];
};

const value = (raw: string) => Number.parseInt(raw, 10) || 0;

export function qualifyLead(input: LeadInput): Qualification {
  const signals: ScoreSignal[] = [
    {
      label: 'Business pain',
      points: input.pain.trim().length >= 60 ? 25 : input.pain.trim().length >= 20 ? 15 : 5,
      max: 25,
      note: input.pain.trim().length >= 60 ? 'Specific operational problem' : 'Problem needs more detail',
    },
    {
      label: 'Budget fit',
      points: value(input.budget),
      max: 25,
      note: value(input.budget) >= 20 ? 'Budget range supports discovery' : 'Budget requires alignment',
    },
    {
      label: 'Timing',
      points: value(input.urgency),
      max: 20,
      note: value(input.urgency) >= 15 ? 'Active near-term need' : 'Longer decision window',
    },
    {
      label: 'Decision access',
      points: value(input.authority),
      max: 20,
      note: value(input.authority) >= 15 ? 'Decision-maker is involved' : 'Buying group needs mapping',
    },
    {
      label: 'Operational scale',
      points: value(input.monthlyLeads) >= 100 ? 10 : value(input.monthlyLeads) >= 30 ? 7 : 3,
      max: 10,
      note: value(input.monthlyLeads) >= 100 ? 'High automation leverage' : 'Focused workflow opportunity',
    },
  ];

  const score = signals.reduce((total, signal) => total + signal.points, 0);
  if (score >= 75) {
    return { score, tier: 'Priority', nextAction: 'Book a 30-minute workflow discovery call within 48 hours.', signals };
  }
  if (score >= 50) {
    return { score, tier: 'Develop', nextAction: 'Send a focused use-case worksheet and schedule a fit review.', signals };
  }
  return { score, tier: 'Nurture', nextAction: 'Share a relevant case study and revisit when timing or scope becomes clearer.', signals };
}

export function formatLeadBrief(input: LeadInput, result: Qualification) {
  return `# Lead qualification: ${input.company || 'Untitled lead'}\n\n**Contact:** ${input.contact || 'Not provided'}\n**Industry:** ${input.industry || 'Not provided'}\n**Fit:** ${result.tier} (${result.score}/100)\n\n## Business need\n${input.pain || 'Not provided'}\n\n## Context\n- Team size: ${input.teamSize || 'Not provided'}\n- Monthly leads: ${input.monthlyLeads || 'Not provided'}\n- Current systems: ${input.systems || 'Not provided'}\n\n## Recommended next action\n${result.nextAction}\n\n## Score signals\n${result.signals.map((signal) => `- ${signal.label}: ${signal.points}/${signal.max} — ${signal.note}`).join('\n')}\n`;
}
