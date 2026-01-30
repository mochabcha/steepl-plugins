'use client';

import React, { useState } from 'react';

type ViewMode = 'desktop' | 'tablet' | 'mobile';

interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  textMuted: string;
  border: string;
  success: string;
  warning: string;
  error: string;
  info: string;
}

interface ThemeTypography {
  fontFamily: string;
  headingFamily: string;
  baseFontSize: string;
  lineHeight: string;
  fontWeights: {
    light: number;
    normal: number;
    medium: number;
    semibold: number;
    bold: number;
  };
  headingSizes: {
    h1: string;
    h2: string;
    h3: string;
    h4: string;
    h5: string;
    h6: string;
  };
}

const defaultColors: ThemeColors = {
  primary: '#3b82f6',
  secondary: '#8b5cf6',
  accent: '#f59e0b',
  background: '#ffffff',
  surface: '#f9fafb',
  text: '#1f2937',
  textMuted: '#6b7280',
  border: '#e5e7eb',
  success: '#22c55e',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6',
};

const defaultTypography: ThemeTypography = {
  fontFamily: 'Inter, system-ui, sans-serif',
  headingFamily: 'Inter, system-ui, sans-serif',
  baseFontSize: '16px',
  lineHeight: '1.5',
  fontWeights: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  headingSizes: {
    h1: '2.25rem',
    h2: '1.875rem',
    h3: '1.5rem',
    h4: '1.25rem',
    h5: '1.125rem',
    h6: '1rem',
  },
};

export const ThemePreview: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('desktop');
  const [showNav, setShowNav] = useState(false);
  
  const colors = defaultColors;
  const typography = defaultTypography;

  const getPreviewWidth = () => {
    switch (viewMode) {
      case 'mobile': return '375px';
      case 'tablet': return '768px';
      default: return '100%';
    }
  };

  return (
    <div style={{ 
      padding: '2rem', 
      fontFamily: typography.fontFamily,
      background: '#f3f4f6',
      minHeight: '100vh'
    }}>
      {/* Header Controls */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '2rem',
        background: 'white',
        padding: '1rem 1.5rem',
        borderRadius: '0.75rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 600, color: colors.text }}>
            🎨 Theme Preview
          </h1>
          <p style={{ margin: '0.25rem 0 0', color: colors.textMuted, fontSize: '0.875rem' }}>
            Preview your theme across colors, typography, components and layouts
          </p>
        </div>
        
        {/* View Mode Switcher */}
        <div style={{ display: 'flex', gap: '0.5rem', background: colors.surface, padding: '0.25rem', borderRadius: '0.5rem' }}>
          {(['desktop', 'tablet', 'mobile'] as ViewMode[]).map(mode => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              style={{
                padding: '0.5rem 1rem',
                background: viewMode === mode ? 'white' : 'transparent',
                border: 'none',
                borderRadius: '0.375rem',
                cursor: 'pointer',
                fontWeight: viewMode === mode ? 600 : 400,
                color: viewMode === mode ? colors.primary : colors.textMuted,
                boxShadow: viewMode === mode ? '0 1px 2px rgba(0,0,0,0.1)' : 'none',
                textTransform: 'capitalize'
              }}
            >
              {mode === 'desktop' ? '🖥️' : mode === 'tablet' ? '📱' : '📲'} {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Main Preview Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '2rem' }}>
        {/* Sidebar - Theme Definition */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Colors */}
          <section style={{ background: 'white', borderRadius: '0.75rem', padding: '1.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <h2 style={{ margin: '0 0 1rem', fontSize: '1rem', fontWeight: 600, color: colors.text }}>
              🎨 Color Palette
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              {Object.entries(colors).map(([name, color]) => (
                <div key={name} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ 
                    width: '28px', 
                    height: '28px', 
                    background: color, 
                    borderRadius: '0.375rem',
                    border: '1px solid rgba(0,0,0,0.1)'
                  }} />
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 500, color: colors.text, textTransform: 'capitalize' }}>
                      {name.replace(/([A-Z])/g, ' $1').trim()}
                    </div>
                    <div style={{ fontSize: '0.625rem', color: colors.textMuted, fontFamily: 'monospace' }}>
                      {color}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Typography */}
          <section style={{ background: 'white', borderRadius: '0.75rem', padding: '1.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <h2 style={{ margin: '0 0 1rem', fontSize: '1rem', fontWeight: 600, color: colors.text }}>
              ✏️ Typography
            </h2>
            <div style={{ fontSize: '0.875rem', color: colors.text }}>
              <div style={{ marginBottom: '0.75rem' }}>
                <span style={{ color: colors.textMuted }}>Font Family:</span>
                <div style={{ fontFamily: typography.fontFamily, fontWeight: 500 }}>
                  {typography.fontFamily.split(',')[0]}
                </div>
              </div>
              <div style={{ marginBottom: '0.75rem' }}>
                <span style={{ color: colors.textMuted }}>Base Size:</span>
                <div style={{ fontWeight: 500 }}>{typography.baseFontSize}</div>
              </div>
              <div>
                <span style={{ color: colors.textMuted }}>Line Height:</span>
                <div style={{ fontWeight: 500 }}>{typography.lineHeight}</div>
              </div>
            </div>
            
            {/* Heading Samples */}
            <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: `1px solid ${colors.border}` }}>
              <div style={{ fontSize: '0.75rem', color: colors.textMuted, marginBottom: '0.5rem' }}>Heading Sizes</div>
              {Object.entries(typography.headingSizes).map(([level, size]) => (
                <div key={level} style={{ 
                  fontSize: size, 
                  fontWeight: 600, 
                  lineHeight: 1.2,
                  marginBottom: '0.25rem',
                  color: colors.text
                }}>
                  {level.toUpperCase()} - {size}
                </div>
              ))}
            </div>
          </section>

          {/* Font Weights */}
          <section style={{ background: 'white', borderRadius: '0.75rem', padding: '1.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <h2 style={{ margin: '0 0 1rem', fontSize: '1rem', fontWeight: 600, color: colors.text }}>
              ⚖️ Font Weights
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {Object.entries(typography.fontWeights).map(([name, weight]) => (
                <div key={name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: weight, color: colors.text, textTransform: 'capitalize' }}>
                    {name} Text
                  </span>
                  <span style={{ fontSize: '0.75rem', color: colors.textMuted, fontFamily: 'monospace' }}>
                    {weight}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Main Preview Area */}
        <div style={{ 
          background: 'white', 
          borderRadius: '0.75rem', 
          overflow: 'hidden',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          {/* Preview Frame */}
          <div style={{ 
            width: getPreviewWidth(),
            margin: viewMode !== 'desktop' ? '0 auto' : undefined,
            transition: 'width 0.3s ease',
            border: viewMode !== 'desktop' ? `1px solid ${colors.border}` : 'none',
            borderRadius: viewMode !== 'desktop' ? '0.5rem' : 0,
            overflow: 'hidden',
            marginTop: viewMode !== 'desktop' ? '1rem' : 0,
            marginBottom: viewMode !== 'desktop' ? '1rem' : 0,
          }}>
            {/* Navigation Preview */}
            <nav style={{ 
              background: colors.primary, 
              padding: viewMode === 'mobile' ? '0.75rem 1rem' : '1rem 2rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div style={{ color: 'white', fontWeight: 700, fontSize: viewMode === 'mobile' ? '1rem' : '1.25rem' }}>
                ⛪ Church Name
              </div>
              
              {viewMode === 'mobile' ? (
                <button 
                  onClick={() => setShowNav(!showNav)}
                  style={{ 
                    background: 'rgba(255,255,255,0.2)', 
                    border: 'none', 
                    padding: '0.5rem',
                    borderRadius: '0.25rem',
                    cursor: 'pointer',
                    color: 'white',
                    fontSize: '1.25rem'
                  }}
                >
                  ☰
                </button>
              ) : (
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  {['Home', 'About', 'Sermons', 'Events', 'Ministries', 'Contact'].map(item => (
                    <a key={item} href="#" style={{ color: 'white', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 500 }}>
                      {item}
                    </a>
                  ))}
                </div>
              )}
            </nav>
            
            {/* Mobile Nav Dropdown */}
            {viewMode === 'mobile' && showNav && (
              <div style={{ background: colors.surface, padding: '1rem', borderBottom: `1px solid ${colors.border}` }}>
                {['Home', 'About', 'Sermons', 'Events', 'Ministries', 'Contact'].map(item => (
                  <a key={item} href="#" style={{ 
                    display: 'block',
                    color: colors.text, 
                    textDecoration: 'none', 
                    padding: '0.75rem 0',
                    borderBottom: `1px solid ${colors.border}`,
                    fontWeight: 500
                  }}>
                    {item}
                  </a>
                ))}
              </div>
            )}

            {/* Hero Section */}
            <section style={{ 
              background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`,
              padding: viewMode === 'mobile' ? '3rem 1.5rem' : '5rem 3rem',
              textAlign: 'center',
              color: 'white'
            }}>
              <h1 style={{ 
                fontSize: viewMode === 'mobile' ? '1.75rem' : typography.headingSizes.h1,
                fontWeight: 700,
                marginBottom: '1rem'
              }}>
                Welcome to Our Church
              </h1>
              <p style={{ 
                fontSize: viewMode === 'mobile' ? '1rem' : '1.125rem',
                opacity: 0.9,
                maxWidth: '600px',
                margin: '0 auto 2rem'
              }}>
                A place of worship, community, and spiritual growth. Join us this Sunday!
              </p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button style={{
                  background: 'white',
                  color: colors.primary,
                  border: 'none',
                  padding: '0.875rem 2rem',
                  borderRadius: '0.5rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}>
                  Plan Your Visit
                </button>
                <button style={{
                  background: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  border: '2px solid white',
                  padding: '0.875rem 2rem',
                  borderRadius: '0.5rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}>
                  Watch Online
                </button>
              </div>
            </section>

            {/* Component Showcase */}
            <section style={{ padding: viewMode === 'mobile' ? '2rem 1rem' : '3rem 2rem' }}>
              <h2 style={{ 
                fontSize: typography.headingSizes.h2, 
                fontWeight: 600, 
                color: colors.text,
                marginBottom: '2rem',
                textAlign: 'center'
              }}>
                UI Components
              </h2>
              
              {/* Buttons */}
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: typography.headingSizes.h4, fontWeight: 600, color: colors.text, marginBottom: '1rem' }}>
                  Buttons
                </h3>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <button style={{ background: colors.primary, color: 'white', border: 'none', padding: '0.625rem 1.25rem', borderRadius: '0.375rem', fontWeight: 500, cursor: 'pointer' }}>
                    Primary
                  </button>
                  <button style={{ background: colors.secondary, color: 'white', border: 'none', padding: '0.625rem 1.25rem', borderRadius: '0.375rem', fontWeight: 500, cursor: 'pointer' }}>
                    Secondary
                  </button>
                  <button style={{ background: colors.accent, color: 'white', border: 'none', padding: '0.625rem 1.25rem', borderRadius: '0.375rem', fontWeight: 500, cursor: 'pointer' }}>
                    Accent
                  </button>
                  <button style={{ background: 'transparent', color: colors.primary, border: `2px solid ${colors.primary}`, padding: '0.625rem 1.25rem', borderRadius: '0.375rem', fontWeight: 500, cursor: 'pointer' }}>
                    Outline
                  </button>
                </div>
              </div>

              {/* Cards */}
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: typography.headingSizes.h4, fontWeight: 600, color: colors.text, marginBottom: '1rem' }}>
                  Cards
                </h3>
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: viewMode === 'mobile' ? '1fr' : 'repeat(3, 1fr)', 
                  gap: '1rem' 
                }}>
                  {['Sermon Series', 'Upcoming Event', 'Ministry'].map((title, i) => (
                    <div key={i} style={{ 
                      border: `1px solid ${colors.border}`,
                      borderRadius: '0.5rem',
                      overflow: 'hidden'
                    }}>
                      <div style={{ 
                        height: '100px', 
                        background: `linear-gradient(135deg, ${colors.primary}${i === 0 ? '' : i === 1 ? '80' : '60'}, ${colors.secondary})`
                      }} />
                      <div style={{ padding: '1rem' }}>
                        <h4 style={{ margin: '0 0 0.5rem', fontSize: '1rem', fontWeight: 600, color: colors.text }}>
                          {title}
                        </h4>
                        <p style={{ margin: 0, fontSize: '0.875rem', color: colors.textMuted }}>
                          Sample card description text.
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Alerts */}
              <div>
                <h3 style={{ fontSize: typography.headingSizes.h4, fontWeight: 600, color: colors.text, marginBottom: '1rem' }}>
                  Alerts
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {[
                    { type: 'success', icon: '✓', message: 'Success message' },
                    { type: 'warning', icon: '⚠', message: 'Warning message' },
                    { type: 'error', icon: '✕', message: 'Error message' },
                    { type: 'info', icon: 'ℹ', message: 'Info message' },
                  ].map(alert => (
                    <div key={alert.type} style={{
                      padding: '0.875rem 1rem',
                      borderRadius: '0.375rem',
                      background: `${colors[alert.type as keyof ThemeColors]}15`,
                      border: `1px solid ${colors[alert.type as keyof ThemeColors]}30`,
                      color: colors[alert.type as keyof ThemeColors],
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      fontWeight: 500
                    }}>
                      <span>{alert.icon}</span>
                      {alert.message}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Footer */}
            <footer style={{ 
              background: colors.text, 
              color: 'white', 
              padding: viewMode === 'mobile' ? '2rem 1rem' : '3rem 2rem',
              textAlign: 'center'
            }}>
              <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.25rem', fontWeight: 600 }}>
                ⛪ Church Name
              </h3>
              <p style={{ margin: 0, opacity: 0.7, fontSize: '0.875rem' }}>
                123 Main Street, City, State 12345
              </p>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemePreview;
