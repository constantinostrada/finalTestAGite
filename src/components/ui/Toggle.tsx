import React from 'react';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  id?: string;
}

export const Toggle: React.FC<ToggleProps> = ({ checked, onChange, label, id }) => {
  const toggleId = id ?? 'toggle';

  return (
    <div className="toggle-wrapper">
      <button
        type="button"
        id={toggleId}
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`toggle-btn ${checked ? 'toggle-btn--on' : 'toggle-btn--off'}`}
      >
        <span className="toggle-thumb" />
      </button>
      {label && (
        <label htmlFor={toggleId} className="toggle-label" onClick={() => onChange(!checked)}>
          {label}
        </label>
      )}
    </div>
  );
};
