'use client';

import React, { useState } from 'react';

interface Plugin {
  name: string;
  description: string;
  enabled: boolean;
  version?: string;
}

interface Theme {
  name: string;
  description: string;
  active: boolean;
  colors: string[];
  version?: string;
}

export const AdminDashboard: React.FC = () => {
  const [plugins, setPlugins] = useState<Plugin[]>([
    { name: 'Steepl Membership', description: 'User membership management', enabled: true, version: '1.0.0' },
    { name: 'Steepl Locations', description: 'Location management', enabled: true, version: '1.0.0' },
  ]);

  const [themes, setThemes] = useState<Theme[]>([
    { name: 'Default', description: 'Default theme', active: true, colors: ['#000000', '#FFFFFF'], version: '1.0.0' },
    { name: 'Dark', description: 'Dark theme', active: false, colors: ['#1a1a1a', '#e0e0e0'], version: '1.0.0' },
  ]);

  const togglePlugin = (index: number) => {
    const updated = [...plugins];
    updated[index].enabled = !updated[index].enabled;
    setPlugins(updated);
  };

  const activateTheme = (index: number) => {
    const updated = themes.map((t, i) => ({
      ...t,
      active: i === index,
    }));
    setThemes(updated);
  };

  const handlePluginUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      console.log('Plugin uploaded:', file.name);
    }
  };

  const handleThemeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      console.log('Theme uploaded:', file.name);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Admin Dashboard</h1>

      <div style={{ marginTop: '40px' }}>
        <h2>Plugin Manager</h2>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ marginRight: '10px' }}>
            Upload Plugin:
            <input
              type="file"
              accept=".zip,.tar.gz"
              onChange={handlePluginUpload}
              style={{ marginLeft: '10px' }}
            />
          </label>
        </div>
        <div style={{ display: 'grid', gap: '15px' }}>
          {plugins.map((plugin, index) => (
            <div
              key={index}
              style={{
                border: '1px solid #ddd',
                borderRadius: '8px',
                padding: '15px',
                backgroundColor: '#f9f9f9',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ margin: '0 0 5px 0' }}>{plugin.name}</h3>
                  <p style={{ margin: '0 0 5px 0', color: '#666', fontSize: '14px' }}>
                    {plugin.description}
                  </p>
                  {plugin.version && (
                    <p style={{ margin: '0', color: '#999', fontSize: '12px' }}>
                      v{plugin.version}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => togglePlugin(index)}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: plugin.enabled ? '#4CAF50' : '#ccc',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '14px',
                  }}
                >
                  {plugin.enabled ? 'Disable' : 'Enable'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: '40px' }}>
        <h2>Theme Manager</h2>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ marginRight: '10px' }}>
            Upload Theme:
            <input
              type="file"
              accept=".zip,.tar.gz"
              onChange={handleThemeUpload}
              style={{ marginLeft: '10px' }}
            />
          </label>
        </div>
        <div style={{ display: 'grid', gap: '15px' }}>
          {themes.map((theme, index) => (
            <div
              key={index}
              style={{
                border: '1px solid #ddd',
                borderRadius: '8px',
                padding: '15px',
                backgroundColor: theme.active ? '#e8f5e9' : '#f9f9f9',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ margin: '0 0 5px 0' }}>{theme.name}</h3>
                  <p style={{ margin: '0 0 5px 0', color: '#666', fontSize: '14px' }}>
                    {theme.description}
                  </p>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                    {theme.colors.map((color, i) => (
                      <div
                        key={i}
                        style={{
                          width: '24px',
                          height: '24px',
                          backgroundColor: color,
                          borderRadius: '4px',
                          border: '1px solid #ddd',
                        }}
                      />
                    ))}
                  </div>
                  {theme.version && (
                    <p style={{ margin: '8px 0 0 0', color: '#999', fontSize: '12px' }}>
                      v{theme.version}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => activateTheme(index)}
                  disabled={theme.active}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: theme.active ? '#4CAF50' : '#2196F3',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: theme.active ? 'default' : 'pointer',
                    fontSize: '14px',
                    opacity: theme.active ? 0.7 : 1,
                  }}
                >
                  {theme.active ? 'Active' : 'Activate'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
