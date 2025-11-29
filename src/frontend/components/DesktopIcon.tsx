import React from 'react';
import type { FileSystemNode } from '../../backend/modules/filesystem/models/FileSystemModels';
import { useContextMenu } from '../context/ContextMenuContext';

interface DesktopIconProps {
    node: FileSystemNode;
    isSelected: boolean;
    onSelect: () => void;
    onDoubleClick: () => void;
}

export const DesktopIcon: React.FC<DesktopIconProps> = ({ node, isSelected, onSelect, onDoubleClick }) => {
    const { showContextMenu } = useContextMenu();

    const handleContextMenu = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation(); // Prevent desktop context menu
        showContextMenu(e.clientX, e.clientY, [
            { label: 'Open', action: () => onDoubleClick() },
            { label: 'Rename', action: () => console.log('Rename', node.id) },
            { label: 'Delete', action: () => console.log('Delete', node.id), danger: true },
        ]);
    };

    return (
        <div
            onClick={(e) => {
                e.stopPropagation();
                onSelect();
            }}
            onDoubleClick={(e) => {
                e.stopPropagation();
                onDoubleClick();
            }}
            onContextMenu={handleContextMenu}
            style={{
                width: '80px',
                padding: '8px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                borderRadius: '4px',
                backgroundColor: isSelected ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                border: isSelected ? '1px solid rgba(255, 255, 255, 0.2)' : '1px solid transparent',
                cursor: 'pointer',
                userSelect: 'none',
                color: 'white',
                textShadow: '0 1px 2px rgba(0,0,0,0.5)',
            }}
        >
            <div style={{ fontSize: '32px' }}>
                {node.type === 'directory' ? '📁' : '📄'}
            </div>
            <span
                style={{
                    fontSize: '12px',
                    textAlign: 'center',
                    wordBreak: 'break-word',
                    lineHeight: '1.2',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                }}
            >
                {node.name}
            </span>
        </div>
    );
};
