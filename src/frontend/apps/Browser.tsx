import React, { useState } from 'react';

export const Browser: React.FC = () => {
    const [url, setUrl] = useState('https://www.wikipedia.org');
    const [currentUrl, setCurrentUrl] = useState('https://www.wikipedia.org');

    const handleNavigate = (e: React.FormEvent) => {
        e.preventDefault();
        let targetUrl = url;
        if (!targetUrl.startsWith('http://') && !targetUrl.startsWith('https://')) {
            targetUrl = 'https://' + targetUrl;
        }
        setCurrentUrl(targetUrl);
        setUrl(targetUrl);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--space-sm)' }}>
            {/* Navigation Bar */}
            <form
                onSubmit={handleNavigate}
                style={{
                    display: 'flex',
                    gap: 'var(--space-sm)',
                    padding: 'var(--space-xs)',
                    backgroundColor: 'rgba(0,0,0,0.2)',
                    borderRadius: '8px'
                }}
            >
                <button
                    type="button"
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--color-text-main)',
                        cursor: 'pointer',
                        padding: '4px 8px',
                        borderRadius: '4px',
                    }}
                    onClick={() => { }} // Placeholder for back
                >
                    ⬅️
                </button>
                <button
                    type="button"
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--color-text-main)',
                        cursor: 'pointer',
                        padding: '4px 8px',
                        borderRadius: '4px',
                    }}
                    onClick={() => { }} // Placeholder for forward
                >
                    ➡️
                </button>
                <button
                    type="button"
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--color-text-main)',
                        cursor: 'pointer',
                        padding: '4px 8px',
                        borderRadius: '4px',
                    }}
                    onClick={() => setCurrentUrl(currentUrl)} // Reload
                >
                    🔄
                </button>
                <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    style={{
                        flex: 1,
                        background: 'rgba(255,255,255,0.1)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '4px',
                        padding: '4px 12px',
                        color: 'var(--color-text-main)',
                        outline: 'none',
                    }}
                />
            </form>

            {/* Content */}
            <div style={{
                flex: 1,
                backgroundColor: 'white',
                borderRadius: '8px',
                overflow: 'hidden',
                position: 'relative'
            }}>
                <iframe
                    src={currentUrl}
                    style={{
                        width: '100%',
                        height: '100%',
                        border: 'none',
                    }}
                    title="Browser Content"
                    sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
                />
            </div>
        </div>
    );
};
