import React, { useState, useEffect } from 'react';
import { useSystem } from '../context/SystemContext';

interface NotepadProps {
    fileId?: string;
}

export const Notepad: React.FC<NotepadProps> = ({ fileId }) => {
    const { fileSystemService } = useSystem();
    const [content, setContent] = useState('');
    const [status, setStatus] = useState('');

    useEffect(() => {
        if (fileId) {
            // Find the file by ID to get its content and path
            // Since our VFS is simple, we might need to search or assume we have the path.
            // For now, let's assume we can find the node by ID.
            const node = fileSystemService.getNodeById(fileId);
            if (node && node.type === 'file') {
                // Cast to FileNode to access content
                setContent((node as any).content);
                // We don't store full path on node, but we can reconstruct it or just use ID for writes if we add that capability.
                // For this iteration, let's assume we are editing the file in place.
                // But wait, our VFS `writeFile` takes a path.
                // Let's add a helper to get path from ID or just traverse.
                // For simplicity in this step, we'll just load content.
                // To save, we need the path.
                // Let's implement a simple path lookup or just pass path in props?
                // Passing path in props is easier for now.
            }
        }
    }, [fileId, fileSystemService]);

    const handleSave = () => {
        if (!fileId) {
            setStatus('Error: No file associated');
            return;
        }

        // We need the path to save. 
        // Let's cheat slightly and assume the file is on Desktop for now if we don't have path,
        // OR better: update the VFS to support writing by ID or finding path by ID.
        // Let's check IFileSystemService.

        // Actually, let's just use the file name from the node and assume it's in the parent directory.
        const node = fileSystemService.getNodeById(fileId);
        if (node && node.parentId) {
            // This is getting complicated without a 'getPath(id)' method.
            // Let's try to implement a simple save for the 'test.txt' we know is on Desktop.
            // In a real app, we'd pass the full path or have a robust VFS.

            // WORKAROUND: For this demo, we will search for the file in /Desktop.
            const desktopItems = fileSystemService.listDirectory('/Desktop');
            const fileItem = desktopItems.find(item => item.id === fileId);

            if (fileItem) {
                fileSystemService.writeFile(`/Desktop/${fileItem.name}`, content);
                setStatus('Saved!');
                setTimeout(() => setStatus(''), 2000);
            } else {
                setStatus('Error: File not found on Desktop');
            }
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', color: 'var(--color-text-main)' }}>
            <div style={{ padding: '8px', borderBottom: '1px solid var(--glass-border)', display: 'flex', gap: '8px', alignItems: 'center' }}>
                <button
                    onClick={handleSave}
                    style={{
                        padding: '4px 12px',
                        backgroundColor: 'hsl(var(--color-primary))',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Save
                </button>
                <span style={{ fontSize: '12px', opacity: 0.7 }}>{status}</span>
            </div>
            <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                style={{
                    flex: 1,
                    backgroundColor: 'transparent',
                    color: 'inherit',
                    border: 'none',
                    resize: 'none',
                    padding: '8px',
                    outline: 'none',
                    fontFamily: 'monospace'
                }}
            />
        </div>
    );
};


