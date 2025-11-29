import React from 'react';
import { useWindow } from '../context/WindowContext';
import { APP_LIST } from '../utils/apps';
import type { AppDefinition } from '../utils/apps';

export const Taskbar: React.FC = () => {
    const { windows, openWindow, activeWindowId, focusWindow, minimizeWindow } = useWindow();

    const handleAppClick = (app: AppDefinition) => {
        const isOpen = windows.find(w => w.id === app.id);
        if (isOpen) {
            if (activeWindowId === app.id && !isOpen.isMinimized) {
                minimizeWindow(app.id);
            } else {
                focusWindow(app.id);
            }
        } else {
            openWindow(app.id, app.title, app.id);
        }
    };

    return (
        <div
            style={{
                position: 'absolute',
                bottom: 'var(--space-md)',
                left: '50%',
                transform: 'translateX(-50%)',
                height: '64px',
                backgroundColor: 'hsl(var(--color-window-bg-glass))',
                backdropFilter: 'blur(var(--glass-blur))',
                border: 'var(--glass-border)',
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                padding: '0 var(--space-md)',
                gap: 'var(--space-md)',
                zIndex: 'var(--z-taskbar)',
                boxShadow: 'var(--glass-shadow)',
            }}
        >
            {APP_LIST.map(app => {
                const isOpen = windows.some(w => w.id === app.id);
                const isActive = activeWindowId === app.id;

                return (
                    <button
                        key={app.id}
                        onClick={() => handleAppClick(app)}
                        style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '12px',
                            border: 'none',
                            backgroundColor: isActive ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                            fontSize: '24px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative',
                            transition: 'all 0.2s ease',
                        }}
                        title={app.title}
                    >
                        {app.icon}
                        {isOpen && (
                            <div
                                style={{
                                    position: 'absolute',
                                    bottom: '-6px',
                                    width: '4px',
                                    height: '4px',
                                    borderRadius: '50%',
                                    backgroundColor: 'hsl(var(--color-primary))',
                                }}
                            />
                        )}
                    </button>
                );
            })}
        </div>
    );
};
