import React, { useEffect, useRef } from 'react';
import { useContextMenu } from '../context/ContextMenuContext';

export const ContextMenu: React.FC = () => {
    const { visible, x, y, items, hideContextMenu } = useContextMenu();
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                hideContextMenu();
            }
        };

        if (visible) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [visible, hideContextMenu]);

    if (!visible) return null;

    return (
        <div
            ref={menuRef}
            style={{
                position: 'fixed',
                top: y,
                left: x,
                backgroundColor: 'hsl(var(--color-window-bg-glass))',
                backdropFilter: 'blur(var(--glass-blur))',
                border: 'var(--glass-border)',
                borderRadius: '8px',
                padding: '4px',
                minWidth: '160px',
                boxShadow: 'var(--glass-shadow)',
                zIndex: 9999,
                display: 'flex',
                flexDirection: 'column',
                gap: '2px',
            }}
            onContextMenu={(e) => e.preventDefault()}
        >
            {items.map((item, index) => (
                <button
                    key={index}
                    onClick={() => {
                        item.action();
                        hideContextMenu();
                    }}
                    style={{
                        textAlign: 'left',
                        padding: '6px 12px',
                        backgroundColor: 'transparent',
                        border: 'none',
                        borderRadius: '4px',
                        color: item.danger ? '#ef4444' : 'hsl(var(--color-text-main))',
                        cursor: 'pointer',
                        fontSize: '13px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                >
                    <span>{item.label}</span>
                    {item.shortcut && <span style={{ opacity: 0.5, fontSize: '11px' }}>{item.shortcut}</span>}
                </button>
            ))}
        </div>
    );
};
