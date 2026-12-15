export function validate(fields, values) {
  const errors = {};
  fields.forEach((f) => {
    const v = (values[f.name] || '').trim();
    if (f.req && !v) errors[f.name] = 'This field is required.';
    else if (f.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) errors[f.name] = 'Enter a valid email address.';
  });
  return errors;
}
