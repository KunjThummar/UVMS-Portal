import React from 'react';
import { Check, Circle } from 'lucide-react';
import { PASSWORD_RULES } from '../../utils/passwordValidation';

export const PasswordRequirements = ({ password = '' }) => {
  const hasStartedTyping = password.length > 0;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
        gap: '6px 12px',
        padding: '10px 12px',
        borderRadius: 'var(--radius-btn)',
        background: 'var(--color-bg)',
        border: '1px solid var(--border-light)',
        fontSize: '12px'
      }}
    >
      {PASSWORD_RULES.map((rule) => {
        const passed = rule.test(password);
        const color = passed
          ? '#047857'
          : hasStartedTyping
            ? '#B45309'
            : 'var(--color-text-muted)';

        return (
          <div
            key={rule.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              color,
              fontWeight: passed ? 600 : 400,
              transition: 'color var(--transition-fast)'
            }}
          >
            {passed ? (
              <Check size={13} style={{ flexShrink: 0 }} />
            ) : (
              <Circle size={11} style={{ flexShrink: 0 }} />
            )}
            <span>{rule.label}</span>
          </div>
        );
      })}
    </div>
  );
};

export default PasswordRequirements;
