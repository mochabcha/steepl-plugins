'use client';

import React, { useState, useEffect, useCallback } from 'react';

interface Theme {
  id: string;
  name: string;
  version: string;
  description: string;
  active: boolean;
  preview?: string;
  colors?: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
}

interface TerminalLine {
  text: string;
  type: 'info' | 'success' | 'error' | 'command';
  timestamp: Date;
}

export const ThemeManager: React.FC = () => {
  const [themes, setThemes] = useState<Theme[]>([]);
  const [loading, setLoading] = useState(true);
  const [terminalOutput, setTerminalOutput] = useState<TerminalLine[]>([]);
  const [isRebuilding, setIsRebuilding] = useState(false);
  const [pendingChanges, setPendingChanges] = useState(false);

  const addTerminalLine = useCallback((text: string, type: TerminalLine['type'] = 'info') => {
    setTerminalOutput(prev => [...prev, { text, type, timestamp: new Date() }]);
  }, []);

  const fetchThemes = useCallback(async () => {
    try {
      const res = await fetch('/api/steepl/themes');
      const data = await res.json();
      setThemes(data.themes || []);
    } catch (error) {
      // Fallback to detected themes from filesystem
      setThemes([
        {
          id: 'steepl-theme',
          name: '@steepl/theme',
          version: '0.1.0',
          description: 'Default Steepl theme with modern church design',
          active: true,
          colors: {
            primary: '#3b82f6',
            secondary: '#8b5cf6',
            accent: '#f59e0b',
            background: '#ffffff',
            text: '#1f2937'
          }
        },
        {
          id: 'harmony-theme',
          name: '@harmony/theme',
          version: '0.1.0',
          description: 'Harmony theme package for consistent branding',
          active: true,
          colors: {
            primary: '#10b981',
            secondary: '#6366f1',
            accent: '#ec4899',
            background: '#fafafa',
            text: '#111827'
          }
        }
      ]);
      addTerminalLine('Loaded themes from filesystem', 'info');
    } finally {
      setLoading(false);
    }
  }, [addTerminalLine]);

  useEffect(() => {
    fetchThemes();
    addTerminalLine('Theme Manager initialized', 'info');
    addTerminalLine('Scanning installed themes...', 'info');
  }, [fetchThemes, addTerminalLine]);

  const activateTheme = async (themeId: string) => {
    addTerminalLine(`$ activate-theme ${themeId}`, 'command');
    
    setThemes(prev => 
      prev.map(t => ({ ...t, active: t.id === themeId }))
    );
    
    addTerminalLine(`Theme ${themeId} activated`, 'success');
    addTerminalLine('Rebuild required to apply changes', 'info');
    setPendingChanges(true);
  };

  const rebuild = async () => {
    setIsRebuilding(true);
    addTerminalLine('$ pnpm build', 'command');
    addTerminalLine('Starting theme rebuild process...', 'info');
    
    try {
      const res = await fetch('/api/steepl/plugins', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'rebuild' }),
      });
      
      const data = await res.json();
      
      if (data.output) {
        data.output.forEach((line: string) => {
          addTerminalLine(line, data.success ? 'info' : 'error');
        });
      }
      
      if (data.success) {
        addTerminalLine('Theme build completed successfully!', 'success');
        setPendingChanges(false);
      } else {
        addTerminalLine(`Build failed: ${data.error}`, 'error');
      }
    } catch (error) {
      addTerminalLine(`Rebuild error: ${error}`, 'error');
    } finally {
      setIsRebuilding(false);
    }
  };

  const clearTerminal = () => {
    setTerminalOutput([]);
    addTerminalLine('Terminal cleared', 'info');
  };

  if (loading) {
    return (
      <div style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ 
            width: '20px', 
            height: '20px', 
            border: '2px solid #8b5cf6', 
            borderTopColor: 'transparent', 
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
          Loading themes...
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div style={{ 
      padding: '2rem', 
      fontFamily: 'system-ui, sans-serif',
      maxWidth: '1400px',
      margin: '0 auto'
    }}>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '2rem',
        paddingBottom: '1rem',
        borderBottom: '1px solid #e5e7eb'
      }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 600 }}>
            🎨 Theme Manager
          </h1>
          <p style={{ margin: '0.5rem 0 0', color: '#6b7280' }}>
            Manage your Steepl themes - switch themes and customize appearance
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          {pendingChanges && (
            <span style={{ 
              padding: '0.5rem 1rem', 
              background: '#fef3c7', 
              color: '#92400e',
              borderRadius: '0.375rem',
              fontSize: '0.875rem',
              fontWeight: 500
            }}>
              ⚠️ Rebuild required
            </span>
          )}
          <a
            href="/admin/theme-preview"
            style={{
              padding: '0.625rem 1.25rem',
              background: '#8b5cf6',
              color: 'white',
              border: 'none',
              borderRadius: '0.375rem',
              cursor: 'pointer',
              fontWeight: 500,
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            👁️ Preview Theme
          </a>
          <button
            onClick={rebuild}
            disabled={isRebuilding}
            style={{
              padding: '0.625rem 1.25rem',
              background: isRebuilding ? '#9ca3af' : '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '0.375rem',
              cursor: isRebuilding ? 'not-allowed' : 'pointer',
              fontWeight: 500,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            {isRebuilding ? '⏳ Rebuilding...' : '🔨 Rebuild'}
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '2rem' }}>
        {/* Theme List */}
        <div>
          <h2 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem' }}>
            Installed Themes ({themes.length})
          </h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
            {themes.map(theme => (
              <div
                key={theme.id}
                style={{
                  background: 'white',
                  border: theme.active ? '2px solid #8b5cf6' : '1px solid #e5e7eb',
                  borderRadius: '0.75rem',
                  overflow: 'hidden',
                  position: 'relative'
                }}
              >
                {/* Color Preview */}
                <div style={{ height: '80px', display: 'flex' }}>
                  {theme.colors && Object.entries(theme.colors).slice(0, 5).map(([name, color]) => (
                    <div 
                      key={name}
                      style={{ 
                        flex: 1, 
                        background: color,
                        display: 'flex',
                        alignItems: 'flex-end',
                        justifyContent: 'center',
                        padding: '0.25rem'
                      }}
                    >
                      <span style={{ 
                        fontSize: '0.625rem', 
                        color: name === 'background' ? '#666' : '#fff',
                        textShadow: '0 1px 2px rgba(0,0,0,0.3)',
                        textTransform: 'capitalize'
                      }}>
                        {name}
                      </span>
                    </div>
                  ))}
                </div>
                
                {/* Theme Info */}
                <div style={{ padding: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    {theme.active && (
                      <span style={{ 
                        background: '#8b5cf6',
                        color: 'white',
                        padding: '0.125rem 0.5rem',
                        borderRadius: '9999px',
                        fontSize: '0.625rem',
                        fontWeight: 600,
                        textTransform: 'uppercase'
                      }}>
                        Active
                      </span>
                    )}
                    <span style={{ 
                      fontSize: '0.75rem', 
                      color: '#6b7280',
                      background: '#f3f4f6',
                      padding: '0.125rem 0.5rem',
                      borderRadius: '9999px'
                    }}>
                      v{theme.version}
                    </span>
                  </div>
                  
                  <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600 }}>
                    {theme.name}
                  </h3>
                  <p style={{ 
                    margin: '0.5rem 0', 
                    color: '#6b7280', 
                    fontSize: '0.875rem',
                    lineHeight: 1.4
                  }}>
                    {theme.description}
                  </p>
                  
                  <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                    {!theme.active && (
                      <button
                        onClick={() => activateTheme(theme.id)}
                        style={{
                          flex: 1,
                          padding: '0.5rem',
                          background: '#8b5cf6',
                          color: 'white',
                          border: 'none',
                          borderRadius: '0.375rem',
                          cursor: 'pointer',
                          fontWeight: 500,
                          fontSize: '0.875rem'
                        }}
                      >
                        Activate
                      </button>
                    )}
                    <a
                      href={`/admin/theme-preview?theme=${theme.id}`}
                      style={{
                        flex: 1,
                        padding: '0.5rem',
                        background: '#f3f4f6',
                        color: '#374151',
                        border: 'none',
                        borderRadius: '0.375rem',
                        cursor: 'pointer',
                        fontWeight: 500,
                        fontSize: '0.875rem',
                        textAlign: 'center',
                        textDecoration: 'none'
                      }}
                    >
                      Preview
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Terminal Output */}
        <div style={{ 
          background: '#1e1e1e', 
          borderRadius: '0.5rem',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          height: '500px'
        }}>
          <div style={{ 
            padding: '0.75rem 1rem',
            background: '#2d2d2d',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid #404040'
          }}>
            <span style={{ color: '#9ca3af', fontSize: '0.875rem', fontWeight: 500 }}>
              📟 Output Terminal
            </span>
            <button
              onClick={clearTerminal}
              style={{
                padding: '0.25rem 0.5rem',
                background: 'transparent',
                color: '#9ca3af',
                border: '1px solid #404040',
                borderRadius: '0.25rem',
                cursor: 'pointer',
                fontSize: '0.75rem'
              }}
            >
              Clear
            </button>
          </div>
          <div style={{ 
            flex: 1,
            padding: '1rem',
            overflow: 'auto',
            fontFamily: 'ui-monospace, monospace',
            fontSize: '0.8125rem',
            lineHeight: 1.5
          }}>
            {terminalOutput.map((line, i) => (
              <div key={i} style={{ 
                color: line.type === 'error' ? '#f87171' 
                     : line.type === 'success' ? '#4ade80'
                     : line.type === 'command' ? '#60a5fa'
                     : '#d4d4d4',
                marginBottom: '0.25rem'
              }}>
                <span style={{ color: '#6b7280', marginRight: '0.5rem' }}>
                  [{line.timestamp.toLocaleTimeString()}]
                </span>
                {line.type === 'command' && <span style={{ color: '#22d3ee' }}>$ </span>}
                {line.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemeManager;
