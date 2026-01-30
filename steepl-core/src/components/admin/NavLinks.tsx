import React from 'react';

export const SteeplNavLinks: React.FC = () => {
  return (
    <>
      <span className="nav__label">Steepl</span>
      <a href="/admin/plugins" className="nav__link">
        <span className="nav__link-label">Plugins</span>
      </a>
      <a href="/admin/themes" className="nav__link">
        <span className="nav__link-label">Themes</span>
      </a>
    </>
  );
};
