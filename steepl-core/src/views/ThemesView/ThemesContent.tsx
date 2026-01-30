'use client';

import React, { useState, useEffect, useCallback } from 'react';

interface Theme {
  id: string;
  name: string;
  description: string;
  version: string;
  author?: string;
  colors?: Record<string, string>;
  fonts?: Record<string, string>;
  preview?: string;
  active: boolean;
}

interface LogEntry {
  timestamp: string;
  level: 'info' | 'warn' | 'error';
  message: string;
}

interface ConfirmDialog {
  open: boolean;
  theme: Theme | null;
}

export const ThemesContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'installed' | 'upload' | 'preview'>('installed');
  const [themes, setThemes] = useState<Theme[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [previewBreakpoint, setPreviewBreakpoint] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialog>({
    open: false,
    theme: null,
  });

  const addLog = useCallback((level: LogEntry['level'], message: string) => {
    const timestamp = new Date().toISOString();
    const prefix = `[STEEPL:THEMES]`;
    
    if (level === 'error') {
      console.error(`${prefix} [ERROR] ${message}`);
    } else if (level === 'warn') {
      console.warn(`${prefix} [WARN] ${message}`);
    } else {
      console.log(`${prefix} [INFO] ${message}`);
    }
    
    setLogs(prev => [...prev, { timestamp, level, message }]);
  }, []);

  const fetchThemes = useCallback(async () => {
    addLog('info', 'Fetching themes list...');
    try {
      const response = await fetch('/api/steepl/themes');
      if (response.ok) {
        const data = await response.json();
        const themeList = data.themes || [];
        setThemes(themeList);
        addLog('info', `Loaded ${themeList.length} themes`);
        themeList.forEach((t: Theme) => {
          addLog('info', `  - ${t.name} v${t.version}: ${t.active ? 'ACTIVE' : 'inactive'}`);
        });
      }
    } catch (error) {
      addLog('error', `Failed to fetch themes: ${error}`);
    } finally {
      setLoading(false);
    }
  }, [addLog]);

  useEffect(() => {
    fetchThemes();
  }, [fetchThemes]);

  const handleActivateClick = (theme: Theme) => {
    if (theme.active) return; // Already active
    setConfirmDialog({ open: true, theme });
  };

  const executeActivate = async () => {
    const theme = confirmDialog.theme;
    if (!theme) return;
    
    setConfirmDialog({ open: false, theme: null });
    setSaving(theme.name);
    
    addLog('info', `Activating theme: ${theme.name}`);
    
    try {
      const response = await fetch('/api/steepl/themes/activate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ theme: theme.name }),
      });
      
      if (response.ok) {
        const data = await response.json();
        setThemes(prev => prev.map(t => ({
          ...t,
          active: t.name === theme.name
        })));
        
        addLog('info', `Theme ${theme.name} is now ACTIVE`);
        if (data.previousTheme) {
          addLog('info', `Previous theme ${data.previousTheme} deactivated`);
        }
        addLog('info', 'Theme CSS variables will be regenerated');
        addLog('info', 'Server restart required for changes to take effect');
        addLog('info', 'Triggering page reload...');
        
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      } else {
        const error = await response.json();
        addLog('error', `Failed to activate ${theme.name}: ${error.message || error.error}`);
      }
    } catch (error) {
      addLog('error', `Failed to activate ${theme.name}: ${error}`);
    } finally {
      setSaving(null);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    
    setUploading(true);
    addLog('info', `Uploading theme: ${file.name}`);
    
    const formData = new FormData();
    formData.append('theme', file);

    try {
      const response = await fetch('/api/steepl/themes/upload', {
        method: 'POST',
        body: formData,
      });
      
      if (response.ok) {
        addLog('info', `Theme uploaded: ${file.name}`);
        addLog('info', 'Refreshing themes list...');
        fetchThemes();
      } else {
        const error = await response.json();
        addLog('error', `Upload failed: ${error.message}`);
      }
    } catch (error) {
      addLog('error', `Upload failed: ${error}`);
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  };

  const tabs = [
    { id: 'installed', label: 'Installed' },
    { id: 'upload', label: 'Upload' },
    { id: 'preview', label: 'Preview' },
  ] as const;

  const breakpoints = {
    desktop: { width: '100%', label: 'Desktop' },
    tablet: { width: '768px', label: 'Tablet' },
    mobile: { width: '375px', label: 'Mobile' },
  };

  const getColorSwatches = (theme: Theme) => {
    if (theme.colors) {
      return Object.values(theme.colors).slice(0, 5);
    }
    return ['#3b82f6', '#8b5cf6', '#f59e0b', '#ffffff', '#1f2937'];
  };

  return (
    <div style={{ padding: '20px 0' }}>
      <header style={{ marginBottom: '24px' }}>
        <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 600 }}>Themes</h1>
        <p style={{ margin: '8px 0 0', color: 'var(--theme-elevation-500)', fontSize: '14px' }}>
          Manage installed themes - activate or upload new themes
        </p>
      </header>

      <div style={{ borderBottom: '1px solid var(--theme-elevation-100)', marginBottom: '24px' }}>
        <nav style={{ display: 'flex', gap: '0' }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '12px 20px',
                background: 'transparent',
                border: 'none',
                borderBottom: activeTab === tab.id ? '2px solid var(--theme-elevation-800)' : '2px solid transparent',
                color: activeTab === tab.id ? 'var(--theme-elevation-800)' : 'var(--theme-elevation-500)',
                fontWeight: activeTab === tab.id ? 600 : 400,
                fontSize: '14px',
                cursor: 'pointer',
                marginBottom: '-1px',
              }}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {loading ? (
        <div style={{ padding: '40px', textAlign: 'center', color: 'var(--theme-elevation-500)' }}>
          Loading themes...
        </div>
      ) : (
        <>
          {activeTab === 'installed' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {themes.length === 0 ? (
                <div style={{ padding: '40px', textAlign: 'center', color: 'var(--theme-elevation-500)' }}>
                  No themes installed. Upload a theme to get started.
                </div>
              ) : (
                themes.map((theme) => (
                  <div
                    key={theme.name}
                    style={{
                      display: 'flex',
                      alignItems: 'stretch',
                      background: 'var(--theme-elevation-50)',
                      border: theme.active ? '2px solid var(--theme-success-500)' : '1px solid var(--theme-elevation-100)',
                      borderRadius: '4px',
                      overflow: 'hidden',
                    }}
                  >
                    <div style={{ width: '120px', display: 'flex', flexDirection: 'column' }}>
                      {getColorSwatches(theme).map((color, i) => (
                        <div key={i} style={{ flex: 1, background: color, minHeight: '20px' }} />
                      ))}
                    </div>
                    <div style={{ flex: 1, padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                          <span style={{ fontWeight: 600, fontSize: '14px' }}>{theme.name}</span>
                          <span style={{ fontSize: '12px', color: 'var(--theme-elevation-500)' }}>
                            v{theme.version}
                          </span>
                          {theme.author && (
                            <span style={{ fontSize: '12px', color: 'var(--theme-elevation-400)' }}>
                              by {theme.author}
                            </span>
                          )}
                          {theme.active && (
                            <span style={{ 
                              background: 'var(--theme-success-100)',
                              color: 'var(--theme-success-600)',
                              padding: '2px 8px',
                              borderRadius: '9999px',
                              fontSize: '11px',
                              fontWeight: 500,
                            }}>
                              Active
                            </span>
                          )}
                        </div>
                        <p style={{ margin: '6px 0 0', fontSize: '13px', color: 'var(--theme-elevation-600)' }}>
                          {theme.description}
                        </p>
                      </div>
                      {!theme.active && (
                        <button
                          onClick={() => handleActivateClick(theme)}
                          disabled={saving === theme.name}
                          style={{
                            padding: '8px 16px',
                            background: 'var(--theme-elevation-800)',
                            color: 'var(--theme-elevation-0)',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: saving === theme.name ? 'wait' : 'pointer',
                            fontWeight: 500,
                            fontSize: '13px',
                            opacity: saving === theme.name ? 0.6 : 1,
                          }}
                        >
                          {saving === theme.name ? 'Activating...' : 'Activate'}
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'upload' && (
            <div style={{ 
              border: '2px dashed var(--theme-elevation-200)',
              borderRadius: '8px',
              padding: '60px 40px',
              textAlign: 'center',
            }}>
              <input
                type="file"
                id="theme-upload"
                accept=".zip,.tar.gz"
                onChange={handleFileUpload}
                style={{ display: 'none' }}
              />
              <label
                htmlFor="theme-upload"
                style={{
                  display: 'inline-flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '16px',
                  cursor: uploading ? 'not-allowed' : 'pointer',
                }}
              >
                <div style={{ fontSize: '48px' }}>🎨</div>
                <div>
                  <p style={{ margin: 0, fontWeight: 500, fontSize: '16px' }}>
                    {uploading ? 'Uploading...' : 'Drop theme file here or click to upload'}
                  </p>
                  <p style={{ margin: '8px 0 0', fontSize: '13px', color: 'var(--theme-elevation-500)' }}>
                    Supports .zip and .tar.gz files
                  </p>
                </div>
              </label>
            </div>
          )}

          {activeTab === 'preview' && (
            <div>
              <div style={{ marginBottom: '16px', display: 'flex', gap: '8px' }}>
                {(Object.keys(breakpoints) as Array<keyof typeof breakpoints>).map(bp => (
                  <button
                    key={bp}
                    onClick={() => setPreviewBreakpoint(bp)}
                    style={{
                      padding: '8px 16px',
                      background: previewBreakpoint === bp ? 'var(--theme-elevation-800)' : 'var(--theme-elevation-100)',
                      color: previewBreakpoint === bp ? 'var(--theme-elevation-0)' : 'var(--theme-elevation-600)',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontWeight: 500,
                      fontSize: '13px',
                    }}
                  >
                    {breakpoints[bp].label}
                  </button>
                ))}
              </div>
              <div style={{ 
                background: 'var(--theme-elevation-100)',
                borderRadius: '8px',
                padding: '20px',
                display: 'flex',
                justifyContent: 'center',
                minHeight: '500px',
              }}>
                <div style={{
                  width: breakpoints[previewBreakpoint].width,
                  maxWidth: '100%',
                  background: 'var(--theme-elevation-0)',
                  borderRadius: '4px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  overflow: 'hidden',
                }}>
                  <iframe
                    src="/theme-preview"
                    title="Theme Preview"
                    style={{
                      width: '100%',
                      height: '500px',
                      border: 'none',
                    }}
                  />
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* Confirmation Dialog */}
      {confirmDialog.open && confirmDialog.theme && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
        }}>
          <div style={{
            background: 'var(--theme-elevation-0)',
            borderRadius: '8px',
            padding: '24px',
            maxWidth: '480px',
            width: '90%',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
          }}>
            <h3 style={{ margin: '0 0 16px', fontSize: '18px', fontWeight: 600 }}>
              Activate {confirmDialog.theme.name}?
            </h3>

            <div style={{
              background: 'var(--theme-elevation-50)',
              borderRadius: '4px',
              padding: '12px',
              marginBottom: '16px',
              display: 'flex',
              gap: '8px',
            }}>
              <div style={{ display: 'flex', gap: '2px', borderRadius: '4px', overflow: 'hidden' }}>
                {getColorSwatches(confirmDialog.theme).map((color, i) => (
                  <div key={i} style={{ width: '24px', height: '24px', background: color }} />
                ))}
              </div>
              <div>
                <div style={{ fontWeight: 500, fontSize: '14px' }}>{confirmDialog.theme.name}</div>
                <div style={{ fontSize: '12px', color: 'var(--theme-elevation-500)' }}>
                  v{confirmDialog.theme.version}
                </div>
              </div>
            </div>

            <p style={{ margin: '0 0 16px', fontSize: '14px', color: 'var(--theme-elevation-600)' }}>
              This will deactivate the current theme and activate the selected theme. 
              The page will reload to apply the new theme styles.
            </p>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setConfirmDialog({ open: false, theme: null })}
                style={{
                  padding: '10px 20px',
                  background: 'transparent',
                  color: 'var(--theme-elevation-600)',
                  border: '1px solid var(--theme-elevation-200)',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontWeight: 500,
                  fontSize: '14px',
                }}
              >
                Cancel
              </button>
              <button
                onClick={executeActivate}
                style={{
                  padding: '10px 20px',
                  background: 'var(--theme-elevation-800)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontWeight: 500,
                  fontSize: '14px',
                }}
              >
                Activate & Reload
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
