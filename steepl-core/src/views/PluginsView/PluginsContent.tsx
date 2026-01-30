'use client';

import React, { useState, useEffect, useCallback } from 'react';

interface Plugin {
  id: string;
  name: string;
  description: string;
  version: string;
  dependencies?: string[];
  author?: string;
  collections?: string[];
  globals?: string[];
  blocks?: string[];
  enabled: boolean;
}

interface LogEntry {
  timestamp: string;
  level: 'info' | 'warn' | 'error';
  message: string;
}

interface ConfirmDialog {
  open: boolean;
  plugin: Plugin | null;
  action: 'toggle' | 'uninstall';
  dependents: string[];
  missingDeps: string[];
}

export const PluginsContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'installed' | 'upload' | 'output'>('installed');
  const [plugins, setPlugins] = useState<Plugin[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialog>({
    open: false,
    plugin: null,
    action: 'toggle',
    dependents: [],
    missingDeps: [],
  });

  const addLog = useCallback((level: LogEntry['level'], message: string) => {
    const timestamp = new Date().toISOString();
    const prefix = `[STEEPL:PLUGINS]`;
    
    // Log to browser console
    if (level === 'error') {
      console.error(`${prefix} [ERROR] ${message}`);
    } else if (level === 'warn') {
      console.warn(`${prefix} [WARN] ${message}`);
    } else {
      console.log(`${prefix} [INFO] ${message}`);
    }
    
    setLogs(prev => [...prev, { timestamp, level, message }]);
  }, []);

  const fetchPlugins = useCallback(async () => {
    addLog('info', 'Fetching plugins list...');
    try {
      const response = await fetch('/api/steepl/plugins');
      if (response.ok) {
        const data = await response.json();
        const pluginList = data.plugins || [];
        setPlugins(pluginList);
        addLog('info', `Loaded ${pluginList.length} plugins`);
        pluginList.forEach((p: Plugin) => {
          addLog('info', `  - ${p.name} v${p.version}: ${p.enabled ? 'ENABLED' : 'DISABLED'}`);
        });
      }
    } catch (error) {
      addLog('error', `Failed to fetch plugins: ${error}`);
    } finally {
      setLoading(false);
    }
  }, [addLog]);

  useEffect(() => {
    fetchPlugins();
  }, [fetchPlugins]);

  const getDependencyStatus = useCallback((deps?: string[]) => {
    if (!deps || deps.length === 0) return null;
    const missing = deps.filter(dep => !plugins.some(p => p.name === dep && p.enabled));
    return { deps, missing };
  }, [plugins]);

  const getPluginsDependingOn = useCallback((pluginName: string): string[] => {
    return plugins
      .filter(p => p.enabled && p.dependencies?.includes(pluginName))
      .map(p => p.name);
  }, [plugins]);

  const handleToggleClick = (plugin: Plugin) => {
    if (plugin.enabled) {
      // Deactivating - check for dependents
      const dependents = getPluginsDependingOn(plugin.name);
      if (dependents.length > 0) {
        setConfirmDialog({
          open: true,
          plugin,
          action: 'toggle',
          dependents,
          missingDeps: [],
        });
        return;
      }
    } else {
      // Activating - check for missing dependencies
      const depStatus = getDependencyStatus(plugin.dependencies);
      if (depStatus && depStatus.missing.length > 0) {
        setConfirmDialog({
          open: true,
          plugin,
          action: 'toggle',
          dependents: [],
          missingDeps: depStatus.missing,
        });
        return;
      }
    }
    
    // No warnings needed, show restart confirmation
    setConfirmDialog({
      open: true,
      plugin,
      action: 'toggle',
      dependents: [],
      missingDeps: [],
    });
  };

  const handleUninstallClick = (plugin: Plugin) => {
    const dependents = getPluginsDependingOn(plugin.name);
    setConfirmDialog({
      open: true,
      plugin,
      action: 'uninstall',
      dependents,
      missingDeps: [],
    });
  };

  const executeToggle = async () => {
    const plugin = confirmDialog.plugin;
    if (!plugin) return;
    
    setConfirmDialog(prev => ({ ...prev, open: false }));
    setSaving(plugin.name);
    
    const action = plugin.enabled ? 'Deactivating' : 'Activating';
    addLog('info', `${action} plugin: ${plugin.name}`);
    
    try {
      const response = await fetch('/api/steepl/plugins/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plugin: plugin.name }),
      });
      
      if (response.ok) {
        const data = await response.json();
        setPlugins(prev => prev.map(p => 
          p.name === plugin.name ? { ...p, enabled: data.enabled } : p
        ));
        
        const newState = data.enabled ? 'ENABLED' : 'DISABLED';
        addLog('info', `Plugin ${plugin.name} is now ${newState}`);
        
        if (!data.enabled) {
          addLog('warn', `Collections/blocks from ${plugin.name} will be hidden after restart`);
          addLog('warn', `Data remains in database but is inaccessible until re-enabled`);
        } else {
          addLog('info', `Collections/blocks from ${plugin.name} will be available after restart`);
        }
        
        addLog('info', 'Server restart required for changes to take effect');
        addLog('info', 'Triggering server restart...');
        
        // Trigger restart
        setTimeout(() => {
          window.location.reload();
        }, 2000);
        
      } else {
        const error = await response.json();
        addLog('error', `Failed to toggle ${plugin.name}: ${error.message || error.error}`);
      }
    } catch (error) {
      addLog('error', `Failed to toggle ${plugin.name}: ${error}`);
    } finally {
      setSaving(null);
    }
  };

  const executeUninstall = async () => {
    const plugin = confirmDialog.plugin;
    if (!plugin) return;
    
    setConfirmDialog(prev => ({ ...prev, open: false }));
    setSaving(plugin.name);
    
    addLog('info', `Uninstalling plugin: ${plugin.name}`);
    addLog('warn', `This will remove the plugin files but data remains in database`);
    
    try {
      const response = await fetch('/api/steepl/plugins/uninstall', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plugin: plugin.name }),
      });
      
      if (response.ok) {
        addLog('info', `Plugin ${plugin.name} uninstalled successfully`);
        addLog('info', 'Server restart required for changes to take effect');
        
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      } else {
        const error = await response.json();
        addLog('error', `Failed to uninstall ${plugin.name}: ${error.message || error.error}`);
      }
    } catch (error) {
      addLog('error', `Failed to uninstall ${plugin.name}: ${error}`);
    } finally {
      setSaving(null);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    
    setUploading(true);
    addLog('info', `Uploading plugin: ${file.name}`);
    
    const formData = new FormData();
    formData.append('plugin', file);

    try {
      const response = await fetch('/api/steepl/plugins/upload', {
        method: 'POST',
        body: formData,
      });
      
      if (response.ok) {
        addLog('info', `Plugin uploaded: ${file.name}`);
        addLog('info', 'Refreshing plugins list...');
        fetchPlugins();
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
    { id: 'output', label: 'Output' },
  ] as const;

  return (
    <div style={{ padding: '20px 0' }}>
      <header style={{ marginBottom: '24px' }}>
        <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 600 }}>Plugins</h1>
        <p style={{ margin: '8px 0 0', color: 'var(--theme-elevation-500)', fontSize: '14px' }}>
          Manage installed plugins - activate, deactivate, or upload new plugins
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
          Loading plugins...
        </div>
      ) : (
        <>
          {activeTab === 'installed' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {plugins.length === 0 ? (
                <div style={{ padding: '40px', textAlign: 'center', color: 'var(--theme-elevation-500)' }}>
                  No plugins installed. Upload a plugin to get started.
                </div>
              ) : (
                plugins.map((plugin) => {
                  const depStatus = getDependencyStatus(plugin.dependencies);
                  return (
                    <div
                      key={plugin.name}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        padding: '16px 20px',
                        background: 'var(--theme-elevation-50)',
                        border: '1px solid var(--theme-elevation-100)',
                        borderRadius: '4px',
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                          <span style={{ 
                            width: '8px', 
                            height: '8px', 
                            borderRadius: '50%',
                            background: plugin.enabled ? 'var(--theme-success-500)' : 'var(--theme-elevation-400)'
                          }} />
                          <span style={{ fontWeight: 600, fontSize: '14px' }}>{plugin.name}</span>
                          <span style={{ fontSize: '12px', color: 'var(--theme-elevation-500)' }}>
                            v{plugin.version}
                          </span>
                          {plugin.author && (
                            <span style={{ fontSize: '12px', color: 'var(--theme-elevation-400)' }}>
                              by {plugin.author}
                            </span>
                          )}
                        </div>
                        
                        <p style={{ margin: '8px 0 0 18px', fontSize: '13px', color: 'var(--theme-elevation-600)' }}>
                          {plugin.description}
                        </p>

                        {depStatus && (
                          <div style={{ margin: '8px 0 0 18px', fontSize: '12px' }}>
                            <span style={{ color: 'var(--theme-elevation-500)' }}>Dependencies: </span>
                            {depStatus.deps.map((dep, i) => (
                              <span key={dep}>
                                <span style={{ 
                                  color: depStatus.missing.includes(dep) 
                                    ? 'var(--theme-error-500)' 
                                    : 'var(--theme-success-500)'
                                }}>
                                  {dep}
                                </span>
                                {i < depStatus.deps.length - 1 && ', '}
                              </span>
                            ))}
                            {depStatus.missing.length > 0 && (
                              <span style={{ color: 'var(--theme-error-500)', marginLeft: '8px' }}>
                                (missing)
                              </span>
                            )}
                          </div>
                        )}

                        {(plugin.collections || plugin.blocks) && (
                          <div style={{ margin: '8px 0 0 18px', fontSize: '12px', color: 'var(--theme-elevation-500)' }}>
                            {plugin.collections && (
                              <span>Collections: {plugin.collections.join(', ')} </span>
                            )}
                            {plugin.blocks && (
                              <span>Blocks: {plugin.blocks.join(', ')}</span>
                            )}
                          </div>
                        )}
                      </div>
                      
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <button
                          onClick={() => handleToggleClick(plugin)}
                          disabled={saving === plugin.name}
                          style={{
                            padding: '8px 16px',
                            background: plugin.enabled ? 'var(--theme-error-100)' : 'var(--theme-success-100)',
                            color: plugin.enabled ? 'var(--theme-error-600)' : 'var(--theme-success-600)',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: saving === plugin.name ? 'wait' : 'pointer',
                            fontWeight: 500,
                            fontSize: '13px',
                            opacity: saving === plugin.name ? 0.6 : 1,
                            minWidth: '100px',
                          }}
                        >
                          {saving === plugin.name 
                            ? 'Saving...' 
                            : plugin.enabled ? 'Deactivate' : 'Activate'}
                        </button>
                        <button
                          onClick={() => handleUninstallClick(plugin)}
                          disabled={saving === plugin.name}
                          style={{
                            padding: '8px 12px',
                            background: 'transparent',
                            color: 'var(--theme-elevation-500)',
                            border: '1px solid var(--theme-elevation-200)',
                            borderRadius: '4px',
                            cursor: saving === plugin.name ? 'wait' : 'pointer',
                            fontWeight: 500,
                            fontSize: '13px',
                            opacity: saving === plugin.name ? 0.6 : 1,
                          }}
                          title="Uninstall plugin"
                        >
                          Uninstall
                        </button>
                      </div>
                    </div>
                  );
                })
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
                id="plugin-upload"
                accept=".zip,.tar.gz"
                onChange={handleFileUpload}
                style={{ display: 'none' }}
              />
              <label
                htmlFor="plugin-upload"
                style={{
                  display: 'inline-flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '16px',
                  cursor: uploading ? 'not-allowed' : 'pointer',
                }}
              >
                <div style={{ fontSize: '48px' }}>📦</div>
                <div>
                  <p style={{ margin: 0, fontWeight: 500, fontSize: '16px' }}>
                    {uploading ? 'Uploading...' : 'Drop plugin file here or click to upload'}
                  </p>
                  <p style={{ margin: '8px 0 0', fontSize: '13px', color: 'var(--theme-elevation-500)' }}>
                    Supports .zip and .tar.gz files
                  </p>
                </div>
              </label>
            </div>
          )}

          {activeTab === 'output' && (
            <div style={{ 
              background: 'var(--theme-elevation-900)',
              borderRadius: '4px',
              padding: '16px',
              fontFamily: 'monospace',
              fontSize: '13px',
              maxHeight: '400px',
              overflowY: 'auto',
            }}>
              {logs.length === 0 ? (
                <div style={{ color: '#737373' }}>No logs yet</div>
              ) : (
                logs.map((log, i) => (
                  <div key={i} style={{ 
                    padding: '4px 0',
                    color: log.level === 'error' ? '#ef4444' : log.level === 'warn' ? '#f59e0b' : '#a3a3a3'
                  }}>
                    <span style={{ color: '#737373' }}>[{log.timestamp}]</span>{' '}
                    <span style={{ 
                      color: log.level === 'error' ? '#ef4444' : log.level === 'warn' ? '#f59e0b' : '#22c55e' 
                    }}>
                      [{log.level.toUpperCase()}]
                    </span>{' '}
                    {log.message}
                  </div>
                ))
              )}
            </div>
          )}
        </>
      )}

      {/* Confirmation Dialog */}
      {confirmDialog.open && confirmDialog.plugin && (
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
            maxWidth: '500px',
            width: '90%',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          }}>
            <h3 style={{ margin: '0 0 16px', fontSize: '18px', fontWeight: 600, color: 'var(--theme-elevation-900)' }}>
              {confirmDialog.action === 'toggle' 
                ? `${confirmDialog.plugin.enabled ? 'Disable' : 'Enable'} Plugin`
                : 'Uninstall Plugin'
              }
            </h3>
            
            <p style={{ marginBottom: '16px', color: 'var(--theme-elevation-700)' }}>
              {confirmDialog.action === 'toggle' 
                ? `Are you sure you want to ${confirmDialog.plugin.enabled ? 'disable' : 'enable'} ${confirmDialog.plugin.name}?`
                : `Are you sure you want to uninstall ${confirmDialog.plugin.name}?`
              }
            </p>
            
            {confirmDialog.action === 'toggle' && confirmDialog.plugin.enabled && dependencyWarning && (
              <div style={{
                padding: '12px',
                background: 'var(--theme-warning-100)',
                border: '1px solid var(--theme-warning-300)',
                borderRadius: '4px',
                marginBottom: '16px',
              }}>
                <strong style={{ color: 'var(--theme-warning-700)' }}>⚠️ Warning:</strong>
                <p style={{ margin: '8px 0 0', color: 'var(--theme-warning-700)', fontSize: '14px' }}>
                  {dependencyWarning}
                </p>
              </div>
            )}
            
            {confirmDialog.action === 'toggle' && !confirmDialog.plugin.enabled && missingDepsWarning && (
              <div style={{
                padding: '12px',
                background: 'var(--theme-error-100)',
                border: '1px solid var(--theme-error-300)',
                borderRadius: '4px',
                marginBottom: '16px',
              }}>
                <strong style={{ color: 'var(--theme-error-700)' }}>⚠️ Missing Dependencies:</strong>
                <p style={{ margin: '8px 0 0', color: 'var(--theme-error-700)', fontSize: '14px' }}>
                  {missingDepsWarning}
                </p>
              </div>
            )}
            
            <div style={{
              padding: '12px',
              background: 'var(--theme-info-100)',
              border: '1px solid var(--theme-info-300)',
              borderRadius: '4px',
              marginBottom: '16px',
            }}>
              <p style={{ margin: '0 0 8px', color: 'var(--theme-info-700)', fontSize: '14px', fontWeight: 600 }}>
                🔄 Automatic Server Restart
              </p>
              <p style={{ margin: 0, color: 'var(--theme-info-700)', fontSize: '13px', lineHeight: '1.5' }}>
                Plugin changes require a server restart to take effect. The system will automatically trigger a deployment which typically completes in 1-2 minutes.
              </p>
              <p style={{ margin: '8px 0 0', color: 'var(--theme-info-700)', fontSize: '13px', lineHeight: '1.5' }}>
                This page will reload to show the updated state. The backend changes will be live after the deployment completes.
              </p>
            </div>

            <p style={{ margin: '0 0 16px', fontSize: '14px', color: 'var(--theme-elevation-600)' }}>
              {confirmDialog.action === 'uninstall'
                ? 'This will remove the plugin files. Data created by this plugin will remain in the database.'
                : 'The page will reload in 2 seconds after confirmation.'
              }
            </p>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setConfirmDialog(prev => ({ ...prev, open: false }))}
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
                onClick={confirmDialog.action === 'uninstall' ? executeUninstall : executeToggle}
                style={{
                  padding: '10px 20px',
                  background: confirmDialog.action === 'uninstall' || confirmDialog.plugin.enabled
                    ? 'var(--theme-error-500)'
                    : 'var(--theme-success-500)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontWeight: 500,
                  fontSize: '14px',
                }}
              >
                {confirmDialog.action === 'uninstall'
                  ? 'Uninstall'
                  : confirmDialog.plugin.enabled
                    ? 'Disable Plugin'
                    : 'Enable Plugin'
                }
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
