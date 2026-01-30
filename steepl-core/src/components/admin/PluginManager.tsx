'use client';

import React, { useState, useEffect, useCallback } from 'react';

interface Plugin {
  id: string;
  name: string;
  version: string;
  description: string;
  enabled: boolean;
  dependencies?: string[];
  collections?: string[];
  blocks?: string[];
}

interface TerminalLine {
  text: string;
  type: 'info' | 'success' | 'error' | 'command';
  timestamp: Date;
}

export const PluginManager: React.FC = () => {
  const [plugins, setPlugins] = useState<Plugin[]>([]);
  const [loading, setLoading] = useState(true);
  const [terminalOutput, setTerminalOutput] = useState<TerminalLine[]>([]);
  const [isRebuilding, setIsRebuilding] = useState(false);
  const [pendingChanges, setPendingChanges] = useState(false);

  const addTerminalLine = useCallback((text: string, type: TerminalLine['type'] = 'info') => {
    setTerminalOutput(prev => [...prev, { text, type, timestamp: new Date() }]);
  }, []);

  const fetchPlugins = useCallback(async () => {
    try {
      const res = await fetch('/api/steepl/plugins');
      const data = await res.json();
      setPlugins(data.plugins || []);
    } catch (error) {
      addTerminalLine(`Error fetching plugins: ${error}`, 'error');
    } finally {
      setLoading(false);
    }
  }, [addTerminalLine]);

  useEffect(() => {
    fetchPlugins();
    addTerminalLine('Plugin Manager initialized', 'info');
    addTerminalLine('Scanning installed plugins...', 'info');
  }, [fetchPlugins, addTerminalLine]);

  const togglePlugin = async (pluginId: string) => {
    addTerminalLine(`$ toggle ${pluginId}`, 'command');
    
    try {
      const res = await fetch('/api/steepl/plugins', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'toggle', pluginId }),
      });
      
      const data = await res.json();
      
      if (data.success) {
        addTerminalLine(data.message, 'success');
        setPlugins(prev => 
          prev.map(p => p.id === pluginId ? { ...p, enabled: data.enabled } : p)
        );
        setPendingChanges(true);
      } else {
        addTerminalLine(`Error: ${data.error}`, 'error');
      }
    } catch (error) {
      addTerminalLine(`Error toggling plugin: ${error}`, 'error');
    }
  };

  const rebuild = async () => {
    setIsRebuilding(true);
    addTerminalLine('$ pnpm build', 'command');
    addTerminalLine('Starting rebuild process...', 'info');
    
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
        addTerminalLine('Build completed successfully!', 'success');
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
            border: '2px solid #3b82f6', 
            borderTopColor: 'transparent', 
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
          Loading plugins...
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
            🔌 Plugin Manager
          </h1>
          <p style={{ margin: '0.5rem 0 0', color: '#6b7280' }}>
            Manage your Steepl plugins - activate, deactivate, and rebuild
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
        {/* Plugin List */}
        <div>
          <h2 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem' }}>
            Installed Plugins ({plugins.length})
          </h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {plugins.map(plugin => (
              <div
                key={plugin.id}
                style={{
                  padding: '1rem',
                  background: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '0.5rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  opacity: plugin.enabled ? 1 : 0.6
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ 
                      width: '10px', 
                      height: '10px', 
                      borderRadius: '50%',
                      background: plugin.enabled ? '#22c55e' : '#9ca3af'
                    }} />
                    <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600 }}>
                      {plugin.name}
                    </h3>
                    <span style={{ 
                      fontSize: '0.75rem', 
                      color: '#6b7280',
                      background: '#f3f4f6',
                      padding: '0.125rem 0.5rem',
                      borderRadius: '9999px'
                    }}>
                      v{plugin.version}
                    </span>
                  </div>
                  <p style={{ 
                    margin: '0.5rem 0 0', 
                    color: '#6b7280', 
                    fontSize: '0.875rem',
                    paddingLeft: '1.625rem'
                  }}>
                    {plugin.description || 'No description available'}
                  </p>
                  {plugin.collections && plugin.collections.length > 0 && (
                    <div style={{ 
                      marginTop: '0.5rem', 
                      paddingLeft: '1.625rem',
                      display: 'flex',
                      gap: '0.375rem',
                      flexWrap: 'wrap'
                    }}>
                      {plugin.collections.map(col => (
                        <span key={col} style={{
                          fontSize: '0.75rem',
                          background: '#dbeafe',
                          color: '#1d4ed8',
                          padding: '0.125rem 0.5rem',
                          borderRadius: '0.25rem'
                        }}>
                          📦 {col}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <button
                  onClick={() => togglePlugin(plugin.id)}
                  style={{
                    padding: '0.5rem 1rem',
                    background: plugin.enabled ? '#fee2e2' : '#dcfce7',
                    color: plugin.enabled ? '#b91c1c' : '#15803d',
                    border: 'none',
                    borderRadius: '0.375rem',
                    cursor: 'pointer',
                    fontWeight: 500,
                    fontSize: '0.875rem'
                  }}
                >
                  {plugin.enabled ? 'Disable' : 'Enable'}
                </button>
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
          height: '600px'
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

export default PluginManager;
