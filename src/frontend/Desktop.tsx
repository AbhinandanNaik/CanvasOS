import React, { useState, useEffect } from 'react';
import { useWindow } from './context/WindowContext';
import { useSystem } from './context/SystemContext';
import { useContextMenu } from './context/ContextMenuContext';
import { useSettings } from './context/SettingsContext';
import { Window } from './components/Window';
import { Taskbar } from './components/Taskbar';
import { DesktopIcon } from './components/DesktopIcon';
import { APPS } from './utils/apps';
import { getAppMetadataForFile } from './utils/app-definitions';
import type { FileSystemNode } from '../backend/modules/filesystem/models/FileSystemModels';

export const Desktop: React.FC = () => {
    const { windows, activeWindowId, openWindow } = useWindow();
    const { fileSystemService } = useSystem();
    const { showContextMenu } = useContextMenu();
    const { wallpaper } = useSettings();
    const [desktopItems, setDesktopItems] = useState<FileSystemNode[]>([]);
    const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

    useEffect(() => {
        // Initial fetch
        const items = fileSystemService.listDirectory('/Desktop');
        setDesktopItems(items);

        // TODO: Subscribe to VFS changes if/when VFS supports events
    }, [fileSystemService]);

    const handleIconDoubleClick = (item: FileSystemNode) => {
        if (item.type === 'file') {
            const appMetadata = getAppMetadataForFile(item.name);
            if (appMetadata) {
                openWindow(item.id, item.name, appMetadata.id);
            } else {
                console.warn('No app associated with file:', item.name);
            }
        } else if (item.type === 'directory') {
            // Future: Open File Explorer
            console.log('Open directory:', item.name);
        }
    };

    const handleBackgroundClick = () => {
        setSelectedItemId(null);
    };

    const handleContextMenu = (e: React.MouseEvent) => {
        e.preventDefault();
        showContextMenu(e.clientX, e.clientY, [
            { label: 'New Folder', action: () => console.log('New Folder') }, // TODO: Implement
            { label: 'Refresh', action: () => setDesktopItems(fileSystemService.listDirectory('/Desktop')) },
            { label: 'Change Wallpaper', action: () => console.log('Change Wallpaper') },
        ]);
    };

    return (
        <div
            className="desktop"
            onClick={handleBackgroundClick}
            onContextMenu={handleContextMenu}
            style={{
                width: '100vw',
                height: '100vh',
                position: 'relative',
                overflow: 'hidden',
                backgroundImage: `url(${wallpaper})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
        >
            {/* Desktop Icons Layer */}
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    bottom: '64px', // Leave space for taskbar
                    width: '100%',
                    padding: 'var(--space-md)',
                    display: 'flex',
                    flexDirection: 'column',
                    flexWrap: 'wrap',
                    alignContent: 'flex-start',
                    gap: 'var(--space-sm)',
                    zIndex: 0,
                }}
            >
                {desktopItems.map(item => (
                    <DesktopIcon
                        key={item.id}
                        node={item}
                        isSelected={selectedItemId === item.id}
                        onSelect={() => setSelectedItemId(item.id)}
                        onDoubleClick={() => handleIconDoubleClick(item)}
                    />
                ))}
            </div>

            {/* Window Layer */}
            {windows.map(window => (
                <Window
                    key={window.id}
                    id={window.id}
                    title={window.title}
                    zIndex={window.zIndex}
                    isActive={activeWindowId === window.id}
                    isMinimized={window.isMinimized}
                    isMaximized={window.isMaximized}
                    position={window.position}
                    size={window.size}
                >
                    {APPS[window.appId]?.component}
                </Window>
            ))}

            {/* Taskbar Layer */}
            <Taskbar />
        </div>
    );
};
