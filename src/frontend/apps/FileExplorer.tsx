import React, { useState, useEffect } from 'react';
import { useSystem } from '../context/SystemContext';
import { useWindow } from '../context/WindowContext';
import type { FileSystemNode } from '../../backend/modules/filesystem/models/FileSystemModels';
import { getAppMetadataForFile } from '../utils/app-definitions';

export const FileExplorer: React.FC = () => {
    const { fileSystemService } = useSystem();
    const { openWindow } = useWindow();
    const [currentPath, setCurrentPath] = useState('/Documents'); // Default start path
    const [items, setItems] = useState<FileSystemNode[]>([]);
    const [history, setHistory] = useState<string[]>(['/Documents']);
    const [historyIndex, setHistoryIndex] = useState(0);

    useEffect(() => {
        try {
            const dirItems = fileSystemService.listDirectory(currentPath);
            setItems(dirItems);
        } catch (e) {
            console.error('Failed to list directory:', currentPath, e);
            // Fallback to root if path invalid
            if (currentPath !== '/') setCurrentPath('/');
        }
    }, [currentPath, fileSystemService]);

    const navigate = (path: string) => {
        const newHistory = history.slice(0, historyIndex + 1);
        newHistory.push(path);
        setHistory(newHistory);
        setHistoryIndex(newHistory.length - 1);
        setCurrentPath(path);
    };

    const goBack = () => {
        if (historyIndex > 0) {
            setHistoryIndex(historyIndex - 1);
            setCurrentPath(history[historyIndex - 1]);
        }
    };

    const goForward = () => {
        if (historyIndex < history.length - 1) {
            setHistoryIndex(historyIndex + 1);
            setCurrentPath(history[historyIndex + 1]);
        }
    };

    const goUp = () => {
        if (currentPath === '/') return;
        const parts = currentPath.split('/').filter(p => p);
        parts.pop();
        const parentPath = '/' + parts.join('/');
        navigate(parentPath);
    };

    const handleItemDoubleClick = (item: FileSystemNode) => {
        if (item.type === 'directory') {
            const newPath = currentPath === '/' ? `/${item.name}` : `${currentPath}/${item.name}`;
            navigate(newPath);
        } else {
            const appMetadata = getAppMetadataForFile(item.name);
            if (appMetadata) {
                openWindow(item.id, item.name, appMetadata.id);
            }
        }
    };

    const handleCreateFolder = () => {
        const name = prompt('Folder name:');
        if (name) {
            try {
                const newPath = currentPath === '/' ? `/${name}` : `${currentPath}/${name}`;
                fileSystemService.createDirectory(newPath);
                // Refresh
                setItems(fileSystemService.listDirectory(currentPath));
            } catch (e) {
                alert('Failed to create folder');
            }
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', color: 'var(--color-text-main)' }}>
            {/* Toolbar */}
            <div style={{
                padding: '8px',
                borderBottom: '1px solid var(--glass-border)',
                display: 'flex',
                gap: '8px',
                alignItems: 'center'
            }}>
                <button onClick={goBack} disabled={historyIndex === 0} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', opacity: historyIndex === 0 ? 0.5 : 1 }}>⬅️</button>
                <button onClick={goForward} disabled={historyIndex === history.length - 1} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', opacity: historyIndex === history.length - 1 ? 0.5 : 1 }}>➡️</button>
                <button onClick={goUp} disabled={currentPath === '/'} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', opacity: currentPath === '/' ? 0.5 : 1 }}>⬆️</button>

                <div style={{
                    flex: 1,
                    background: 'rgba(0,0,0,0.2)',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '13px',
                    fontFamily: 'monospace'
                }}>
                    {currentPath}
                </div>

                <button onClick={handleCreateFolder} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}>➕ 📁</button>
            </div>

            {/* Content */}
            <div style={{ flex: 1, overflow: 'auto', padding: '8px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))', gap: '8px' }}>
                    {items.map(item => (
                        <div
                            key={item.id}
                            onDoubleClick={() => handleItemDoubleClick(item)}
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                padding: '8px',
                                cursor: 'pointer',
                                borderRadius: '4px',
                                transition: 'background 0.2s'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                            <div style={{ fontSize: '32px' }}>
                                {item.type === 'directory' ? '📁' : '📄'}
                            </div>
                            <span style={{ fontSize: '12px', textAlign: 'center', wordBreak: 'break-word', marginTop: '4px' }}>
                                {item.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
