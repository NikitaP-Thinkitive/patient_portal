export const VALIDATION_MESSAGES = {
  required: (field: string) => `${field} is required.`,
  select: (choice: string) => `Select ${choice}.`,
  selectAtLeastOne: (thing: string) => `Select at least one ${thing}.`,
  addAtLeastOne: (thing: string) => `Add at least one ${thing}.`,
  format: (example: string) => `Use the format ${example}.`,
  duplicate: (field: string) => `This ${field.toLowerCase()} already exists.`,
  moreThan: (min: number) => `Enter a number more than ${min}.`,
  atMost: (field: string, max: number) => `${field} cannot be more than ${max}.`,
  number: 'Enter a number.',
  wholeNumber: 'Enter a whole number.',
  digitsOnly: 'Use digits only.',
} as const;
