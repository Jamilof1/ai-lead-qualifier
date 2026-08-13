import { describe, expect, it } from 'vitest';
import { qualifyLead, type LeadInput } from './qualifyLead';

const base: LeadInput = {
  company: 'Northstar', contact: 'Maya', industry: 'B2B services', teamSize: '24', monthlyLeads: '140',
  pain: 'Our team manually qualifies requests across email and spreadsheets, creating slow follow-up and inconsistent handoffs.',
  budget: '25', urgency: '20', authority: '20', systems: 'HubSpot, Gmail',
};

describe('qualifyLead', () => {
  it('identifies a priority lead from transparent signals', () => {
    const result = qualifyLead(base);
    expect(result.tier).toBe('Priority');
    expect(result.score).toBe(100);
  });

  it('routes an early lead to nurture', () => {
    const result = qualifyLead({ ...base, pain: 'Exploring AI', budget: '5', urgency: '5', authority: '5', monthlyLeads: '10' });
    expect(result.tier).toBe('Nurture');
    expect(result.score).toBe(23);
  });
});
