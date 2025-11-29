import React from 'react';
import { useWindow } from '../context/WindowContext';
import { useWindowDrag } from '../hooks/useWindowDrag';
import { useWindowResize } from '../hooks/useWindowResize';

interface WindowProps {
    id: string;
    title: string;
    children: React.ReactNode;
    zIndex: number;
    isActive: boolean;
    isMinimized: boolean;
    isMaximized: boolean;
    position: { x: number; y: number };
    size: { width: number; height: number };
}

export const Window: React.FC<WindowProps> = ({ id, title, children, zIndex, isActive, isMinimized, isMaximized, position: initialPosition, size: initialSize }) => {
    const { closeWindow, minimizeWindow, maximizeWindow, restoreWindow, focusWindow } = useWindow();

    const { position, handleMouseDown, isDragging } = useWindowDrag(id, initialPosition);
    const { size, handleResizeStart, isResizing } = useWindowResize(id, initialSize);

    if (isMinimized) return null;

    return (
        <div
            onMouseDown={() => focusWindow(id)}
            style={{
                position: 'absolute',
                top: isMaximized ? 0 : `${position.y}px`,
                left: isMaximized ? 0 : `${position.x}px`,
                width: isMaximized ? '100%' : `${size.width}px`,
                height: isMaximized ? 'calc(100% - 48px)' : `${size.height}px`, // Subtract taskbar height (approx 48px)
                backgroundColor: 'hsl(var(--color-window-bg-glass))',
                backdropFilter: 'blur(var(--glass-blur))',
                border: isMaximized ? 'none' : 'var(--glass-border)',
                borderRadius: isMaximized ? 0 : '12px',
                boxShadow: isActive ? 'var(--glass-shadow), 0 0 0 1px hsl(var(--color-primary))' : 'var(--glass-shadow)',
                zIndex: zIndex,
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                transition: (isDragging || isResizing) ? 'none' : 'box-shadow 0.2s ease, width 0.1s ease, height 0.1s ease, top 0.1s ease, left 0.1s ease',
                color: 'hsl(var(--color-text-main))',
            }}
        >
            {/* Title Bar */}
            <div
                onMouseDown={isMaximized ? undefined : handleMouseDown}
                style={{
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 var(--space-md)',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                    userSelect: 'none',
                    cursor: isMaximized ? 'default' : 'grab',
                    flexShrink: 0,
                }}
            >
                <span style={{ fontSize: '14px', fontWeight: 500 }}>{title}</span>
                <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                        onClick={(e) => { e.stopPropagation(); minimizeWindow(id); }}
                        style={{
                            width: '12px',
                            height: '12px',
                            borderRadius: '50%',
                            border: 'none',
                            backgroundColor: '#f59e0b', // Amber for minimize
                            cursor: 'pointer',
                        }}
                    />
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            isMaximized ? restoreWindow(id) : maximizeWindow(id);
                        }}
                        style={{
                            width: '12px',
                            height: '12px',
                            borderRadius: '50%',
                            border: 'none',
                            backgroundColor: '#22c55e', // Green for maximize
                            cursor: 'pointer',
                        }}
                    />
                    <button
                        onClick={(e) => { e.stopPropagation(); closeWindow(id); }}
                        style={{
                            width: '12px',
                            height: '12px',
                            borderRadius: '50%',
                            border: 'none',
                            backgroundColor: '#ef4444', // Red for close
                            cursor: 'pointer',
                        }}
                    />
                </div>
            </div>

            {/* Content */}
            <div style={{ flex: 1, overflow: 'auto', padding: 'var(--space-md)' }}>
                {children}
            </div>

            {/* Resize Handles - Only show if not maximized */}
            {!isMaximized && (
                <>
                    <div
                        onMouseDown={(e) => handleResizeStart(e, 'se')}
                        style={{
                            position: 'absolute',
                            bottom: 0,
                            right: 0,
                            width: '15px',
                            height: '15px',
                            cursor: 'nwse-resize',
                            zIndex: 10,
                        }}
                    />
                    <div
                        onMouseDown={(e) => handleResizeStart(e, 'e')}
                        style={{
                            position: 'absolute',
                            top: 0,
                            right: 0,
                            width: '5px',
                            height: '100%',
                            cursor: 'ew-resize',
                            zIndex: 5,
                        }}
                    />
                    <div
                        onMouseDown={(e) => handleResizeStart(e, 's')}
                        style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            width: '100%',
                            height: '5px',
                            cursor: 'ns-resize',
                            zIndex: 5,
                        }}
                    />
                </>
            )}
        </div>
    );
};
