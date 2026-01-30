'use client';

import React from 'react';

export const ThemePreviewContent: React.FC = () => {
  return (
    <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Typography Section */}
      <section style={{ marginBottom: '48px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '24px', color: 'var(--theme-elevation-900)' }}>
          Typography
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h1 style={{ fontSize: '48px', fontWeight: 700, margin: 0, color: 'var(--theme-elevation-900)' }}>
            Heading 1 - 48px Bold
          </h1>
          <h2 style={{ fontSize: '36px', fontWeight: 600, margin: 0, color: 'var(--theme-elevation-900)' }}>
            Heading 2 - 36px Semibold
          </h2>
          <h3 style={{ fontSize: '28px', fontWeight: 600, margin: 0, color: 'var(--theme-elevation-800)' }}>
            Heading 3 - 28px Semibold
          </h3>
          <h4 style={{ fontSize: '20px', fontWeight: 500, margin: 0, color: 'var(--theme-elevation-800)' }}>
            Heading 4 - 20px Medium
          </h4>
          <p style={{ fontSize: '16px', lineHeight: '1.6', margin: 0, color: 'var(--theme-elevation-700)' }}>
            Body text - 16px regular. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <p style={{ fontSize: '14px', lineHeight: '1.5', margin: 0, color: 'var(--theme-elevation-600)' }}>
            Small text - 14px regular. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>
          <p style={{ fontSize: '12px', lineHeight: '1.4', margin: 0, color: 'var(--theme-elevation-500)' }}>
            Caption - 12px regular. Duis aute irure dolor in reprehenderit in voluptate.
          </p>
        </div>
      </section>

      {/* Colors Section */}
      <section style={{ marginBottom: '48px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '24px', color: 'var(--theme-elevation-900)' }}>
          Colors
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          {[0, 50, 100, 150, 200, 250, 300, 400, 500, 600, 700, 800, 900, 950, 1000].map(level => (
            <div key={level} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{
                height: '80px',
                background: `var(--theme-elevation-${level})`,
                borderRadius: '8px',
                border: '1px solid var(--theme-elevation-200)',
              }} />
              <span style={{ fontSize: '12px', color: 'var(--theme-elevation-600)' }}>
                elevation-{level}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Buttons Section */}
      <section style={{ marginBottom: '48px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '24px', color: 'var(--theme-elevation-900)' }}>
          Buttons
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
          <button style={{
            padding: '12px 24px',
            background: 'var(--theme-elevation-900)',
            color: 'var(--theme-elevation-0)',
            border: 'none',
            borderRadius: '6px',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer',
          }}>
            Primary Button
          </button>
          <button style={{
            padding: '12px 24px',
            background: 'transparent',
            color: 'var(--theme-elevation-900)',
            border: '1px solid var(--theme-elevation-300)',
            borderRadius: '6px',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer',
          }}>
            Secondary Button
          </button>
          <button style={{
            padding: '12px 24px',
            background: 'var(--theme-success-500)',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer',
          }}>
            Success Button
          </button>
          <button style={{
            padding: '12px 24px',
            background: 'var(--theme-error-500)',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer',
          }}>
            Error Button
          </button>
          <button style={{
            padding: '12px 24px',
            background: 'var(--theme-warning-500)',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer',
          }}>
            Warning Button
          </button>
          <button style={{
            padding: '8px 16px',
            background: 'var(--theme-elevation-900)',
            color: 'var(--theme-elevation-0)',
            border: 'none',
            borderRadius: '6px',
            fontSize: '12px',
            fontWeight: 500,
            cursor: 'pointer',
          }}>
            Small Button
          </button>
          <button style={{
            padding: '16px 32px',
            background: 'var(--theme-elevation-900)',
            color: 'var(--theme-elevation-0)',
            border: 'none',
            borderRadius: '6px',
            fontSize: '16px',
            fontWeight: 500,
            cursor: 'pointer',
          }}>
            Large Button
          </button>
        </div>
      </section>

      {/* Cards Section */}
      <section style={{ marginBottom: '48px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '24px', color: 'var(--theme-elevation-900)' }}>
          Cards
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          <div style={{
            background: 'var(--theme-elevation-0)',
            border: '1px solid var(--theme-elevation-200)',
            borderRadius: '8px',
            padding: '24px',
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: 600, margin: '0 0 12px', color: 'var(--theme-elevation-900)' }}>
              Basic Card
            </h3>
            <p style={{ fontSize: '14px', lineHeight: '1.6', margin: 0, color: 'var(--theme-elevation-600)' }}>
              This is a basic card with a border and padding. It uses elevation-0 for background.
            </p>
          </div>
          <div style={{
            background: 'var(--theme-elevation-50)',
            border: '1px solid var(--theme-elevation-200)',
            borderRadius: '8px',
            padding: '24px',
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: 600, margin: '0 0 12px', color: 'var(--theme-elevation-900)' }}>
              Elevated Card
            </h3>
            <p style={{ fontSize: '14px', lineHeight: '1.6', margin: 0, color: 'var(--theme-elevation-600)' }}>
              This card uses elevation-50 for a slightly elevated appearance.
            </p>
          </div>
          <div style={{
            background: 'var(--theme-elevation-0)',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            borderRadius: '8px',
            padding: '24px',
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: 600, margin: '0 0 12px', color: 'var(--theme-elevation-900)' }}>
              Shadow Card
            </h3>
            <p style={{ fontSize: '14px', lineHeight: '1.6', margin: 0, color: 'var(--theme-elevation-600)' }}>
              This card uses a box shadow instead of a border for depth.
            </p>
          </div>
        </div>
      </section>

      {/* Form Elements Section */}
      <section style={{ marginBottom: '48px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '24px', color: 'var(--theme-elevation-900)' }}>
          Form Elements
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '500px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, marginBottom: '8px', color: 'var(--theme-elevation-800)' }}>
              Text Input
            </label>
            <input
              type="text"
              placeholder="Enter text..."
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid var(--theme-elevation-300)',
                borderRadius: '6px',
                fontSize: '14px',
                color: 'var(--theme-elevation-900)',
                background: 'var(--theme-elevation-0)',
              }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, marginBottom: '8px', color: 'var(--theme-elevation-800)' }}>
              Textarea
            </label>
            <textarea
              placeholder="Enter longer text..."
              rows={4}
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid var(--theme-elevation-300)',
                borderRadius: '6px',
                fontSize: '14px',
                color: 'var(--theme-elevation-900)',
                background: 'var(--theme-elevation-0)',
                resize: 'vertical',
              }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, marginBottom: '8px', color: 'var(--theme-elevation-800)' }}>
              Select
            </label>
            <select style={{
              width: '100%',
              padding: '10px 12px',
              border: '1px solid var(--theme-elevation-300)',
              borderRadius: '6px',
              fontSize: '14px',
              color: 'var(--theme-elevation-900)',
              background: 'var(--theme-elevation-0)',
            }}>
              <option>Option 1</option>
              <option>Option 2</option>
              <option>Option 3</option>
            </select>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <input type="checkbox" id="checkbox1" />
            <label htmlFor="checkbox1" style={{ fontSize: '14px', color: 'var(--theme-elevation-800)' }}>
              Checkbox option
            </label>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <input type="radio" id="radio1" name="radio" />
            <label htmlFor="radio1" style={{ fontSize: '14px', color: 'var(--theme-elevation-800)' }}>
              Radio option
            </label>
          </div>
        </div>
      </section>

      {/* Alerts Section */}
      <section style={{ marginBottom: '48px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '24px', color: 'var(--theme-elevation-900)' }}>
          Alerts
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{
            padding: '16px',
            background: 'var(--theme-success-100)',
            border: '1px solid var(--theme-success-200)',
            borderRadius: '8px',
            color: 'var(--theme-success-700)',
          }}>
            <strong>Success:</strong> This is a success message.
          </div>
          <div style={{
            padding: '16px',
            background: 'var(--theme-error-100)',
            border: '1px solid var(--theme-error-200)',
            borderRadius: '8px',
            color: 'var(--theme-error-700)',
          }}>
            <strong>Error:</strong> This is an error message.
          </div>
          <div style={{
            padding: '16px',
            background: 'var(--theme-warning-100)',
            border: '1px solid var(--theme-warning-200)',
            borderRadius: '8px',
            color: 'var(--theme-warning-700)',
          }}>
            <strong>Warning:</strong> This is a warning message.
          </div>
          <div style={{
            padding: '16px',
            background: 'var(--theme-elevation-100)',
            border: '1px solid var(--theme-elevation-200)',
            borderRadius: '8px',
            color: 'var(--theme-elevation-700)',
          }}>
            <strong>Info:</strong> This is an informational message.
          </div>
        </div>
      </section>

      {/* Layout Examples */}
      <section style={{ marginBottom: '48px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '24px', color: 'var(--theme-elevation-900)' }}>
          Layout Examples
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '16px' }}>
          <div style={{ padding: '24px', background: 'var(--theme-elevation-100)', borderRadius: '8px', textAlign: 'center' }}>
            Column 1
          </div>
          <div style={{ padding: '24px', background: 'var(--theme-elevation-100)', borderRadius: '8px', textAlign: 'center' }}>
            Column 2
          </div>
          <div style={{ padding: '24px', background: 'var(--theme-elevation-100)', borderRadius: '8px', textAlign: 'center' }}>
            Column 3
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px' }}>
          <div style={{ padding: '24px', background: 'var(--theme-elevation-100)', borderRadius: '8px' }}>
            Main content area (2/3 width)
          </div>
          <div style={{ padding: '24px', background: 'var(--theme-elevation-100)', borderRadius: '8px' }}>
            Sidebar (1/3 width)
          </div>
        </div>
      </section>
    </div>
  );
};
