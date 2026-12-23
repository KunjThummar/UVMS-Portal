export const PASSWORD_RULES = [
  {
    id: 'length',
    label: 'At least 8 characters',
    test: (pw) => pw.length >= 8
  },
  {
    id: 'uppercase',
    label: 'At least 1 uppercase letter (A-Z)',
    test: (pw) => /[A-Z]/.test(pw)
  },
  {
    id: 'number',
    label: 'At least 1 number (0-9)',
    test: (pw) => /\d/.test(pw)
  },
  {
    id: 'special',
    label: 'At least 1 special character (!@#$%^&*)',
    test: (pw) => /[^A-Za-z0-9]/.test(pw)
  }
];

export const isStrongPassword = (password = '') =>
  PASSWORD_RULES.every((rule) => rule.test(password));

export const PASSWORD_ERROR_MESSAGE =
  'Password must be at least 8 characters and include at least 1 uppercase letter, 1 number, and 1 special character.';
