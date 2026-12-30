import { assertEquals, assertStringIncludes } from 'https://deno.land/std@0.190.0/testing/asserts.ts';
import { diagnosticContext } from './diagnostic-context.ts';
import { mentorQuota } from '../_shared/mentorQuota.ts';
Deno.test('diagnostic context uses 70% of surplus and rounds up the reserve term', () => {
  const result = diagnosticContext({ profile: { monthlyIncome: 5000 }, costs: { personalMonthly: 3000, fixedProfessionalMonthly: 1000 } });
  assertStringIncludes(result, '700.00');
  assertStringIncludes(result, '35 meses');
});
Deno.test('monthly paid quota includes the 50th question but not the 51st', () => {
  assertEquals(mentorQuota(49, true).blocked, false);
  assertEquals(mentorQuota(50, true).blocked, true);
});
Deno.test('free quota remains five questions', () => {
  assertEquals(mentorQuota(4, false).blocked, false);
  assertEquals(mentorQuota(5, false).blocked, true);
});
