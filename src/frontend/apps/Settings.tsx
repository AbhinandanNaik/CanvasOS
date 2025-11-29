import React, { useState } from 'react';
import { useSettings } from '../context/SettingsContext';

const WALLPAPERS = [
    'https://images.unsplash.com/photo-1477346611705-65d1883cee1e?auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1511300636408-a63a89df3482?auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80',
];

export const Settings: React.FC = () => {
    const { wallpaper, setWallpaper } = useSettings();
    const [customUrl, setCustomUrl] = useState('');

    const handleCustomSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (customUrl) {
            setWallpaper(customUrl);
            setCustomUrl('');
        }
    };

    return (
        <div style={{ padding: '20px', color: 'var(--color-text-main)', height: '100%', overflowY: 'auto' }}>
            <h2 style={{ marginBottom: '20px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>Settings</h2>

            <section style={{ marginBottom: '30px' }}>
                <h3 style={{ marginBottom: '15px' }}>Wallpaper</h3>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '15px', marginBottom: '20px' }}>
                    {WALLPAPERS.map((url, index) => (
                        <div
                            key={index}
                            onClick={() => setWallpaper(url)}
                            style={{
                                aspectRatio: '16/9',
                                backgroundImage: `url(${url})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                border: wallpaper === url ? '2px solid var(--color-primary)' : '2px solid transparent',
                                transition: 'transform 0.2s, border-color 0.2s',
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        />
                    ))}
                </div>

                <form onSubmit={handleCustomSubmit} style={{ display: 'flex', gap: '10px' }}>
                    <input
                        type="text"
                        value={customUrl}
                        onChange={(e) => setCustomUrl(e.target.value)}
                        placeholder="Enter custom image URL..."
                        style={{
                            flex: 1,
                            padding: '8px 12px',
                            borderRadius: '4px',
                            border: '1px solid var(--glass-border)',
                            background: 'rgba(255,255,255,0.05)',
                            color: 'inherit',
                            outline: 'none'
                        }}
                    />
                    <button
                        type="submit"
                        style={{
                            padding: '8px 16px',
                            borderRadius: '4px',
                            border: 'none',
                            background: 'hsl(var(--color-primary))',
                            color: 'white',
                            cursor: 'pointer'
                        }}
                    >
                        Apply
                    </button>
                </form>
            </section>

            <section>
                <h3 style={{ marginBottom: '15px' }}>About</h3>
                <p style={{ opacity: 0.7 }}>CanvasOS v0.1.0</p>
                <p style={{ opacity: 0.7 }}>Enterprise Edition</p>
            </section>
        </div>
    );
};
