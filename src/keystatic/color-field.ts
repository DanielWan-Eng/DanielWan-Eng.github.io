// A colour-picker field for Keystatic (Keystatic has no built-in one).
// Shows a colour swatch you click to pick any colour, the hex code (which you
// can also type), and a button to clear it. Saves a plain hex colour such as
// "#a82c2c" into the content file.
//
// Only Keystatic's editor uses this (during `npm run dev`); the built site
// never loads it. Written with createElement so it can live in a .ts file.
import { createElement as h, type ReactElement } from 'react';

const HEX = /^#[0-9a-f]{6}$/i;

// The shape Keystatic expects from a custom form field (Keystatic doesn't
// export this type publicly, so it's written out here).
type StoredValue = string | number | boolean | null | Date | object | undefined;
interface BasicFormField<Value> {
  kind: 'form';
  label?: string;
  Input(props: { value: Value; onChange(value: Value): void; autoFocus: boolean; forceValidation: boolean }): ReactElement | null;
  defaultValue(): Value;
  parse(value: StoredValue): Value;
  serialize(value: Value): { value: StoredValue };
  validate(value: Value): Value;
  reader: { parse(value: StoredValue): Value };
}

export function colorField({
  label,
  description,
}: {
  label: string;
  description?: string;
}): BasicFormField<string | null> {
  return {
    kind: 'form',
    label,
    defaultValue: () => null,
    parse: (value) => (typeof value === 'string' && value.trim() ? value.trim() : null),
    serialize: (value) => ({ value: value ?? undefined }),
    validate: (value) => {
      if (value !== null && !HEX.test(value)) {
        throw new Error(`${label} must be a colour like #a82c2c`);
      }
      return value;
    },
    reader: {
      parse: (value) => (typeof value === 'string' && value.trim() ? value.trim() : null),
    },
    Input({ value, onChange }) {
      const valid = value !== null && HEX.test(value);
      return h(
        'div',
        {
          style: {
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
            // Match Keystatic's own field labels
            fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
          },
        },
        h('span', { style: { fontSize: 14, fontWeight: 500 } }, label),
        description && h('span', { style: { fontSize: 13, opacity: 0.7 } }, description),
        h(
          'div',
          { style: { display: 'flex', alignItems: 'center', gap: 10 } },
          // The colour swatch: clicking it opens the system colour picker
          h('input', {
            type: 'color',
            'aria-label': `${label}: pick a colour`,
            value: valid ? value : '#ffffff',
            onChange: (e: { target: { value: string } }) => onChange(e.target.value),
            style: { width: 44, height: 32, padding: 0, border: '1px solid #ccc', borderRadius: 6, cursor: 'pointer', background: 'none' },
          }),
          // The hex code, editable by hand
          h('input', {
            type: 'text',
            'aria-label': `${label}: hex code`,
            placeholder: 'No colour',
            value: value ?? '',
            onChange: (e: { target: { value: string } }) => onChange(e.target.value.trim() || null),
            style: { width: 110, height: 32, padding: '0 8px', border: '1px solid #ccc', borderRadius: 6, fontFamily: 'monospace' },
          }),
          value !== null &&
            h(
              'button',
              {
                type: 'button',
                onClick: () => onChange(null),
                style: { height: 32, padding: '0 10px', border: '1px solid #ccc', borderRadius: 6, background: 'none', cursor: 'pointer' },
              },
              'Clear',
            ),
        ),
      );
    },
  };
}
