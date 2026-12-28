import { describe, expect, it } from 'vitest';

import { VALIDATION_MESSAGES as V } from './validationMessages';

describe('VALIDATION_MESSAGES', () => {
  it('builds sentence-case messages ending in a period', () => {
    expect(V.required('Clinic name')).toBe('Clinic name is required.');
    expect(V.select('a clinic')).toBe('Select a clinic.');
    expect(V.selectAtLeastOne('role')).toBe('Select at least one role.');
    expect(V.addAtLeastOne('question')).toBe('Add at least one question.');
    expect(V.format('(403) 555-0146')).toBe('Use the format (403) 555-0146.');
    expect(V.moreThan(0)).toBe('Enter a number more than 0.');
    expect(V.atMost('A percentage', 100)).toBe('A percentage cannot be more than 100.');
  });

  it('lowercases the field in duplicate messages', () => {
    expect(V.duplicate('Fee code')).toBe('This fee code already exists.');
  });
});
