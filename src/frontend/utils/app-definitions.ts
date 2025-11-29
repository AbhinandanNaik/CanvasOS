export interface AppMetadata {
    id: string;
    title: string;
    icon: string;
}

export const APP_METADATA: Record<string, AppMetadata> = {
    notepad: {
        id: 'notepad',
        title: 'Notepad',
        icon: '📝',
    },
    settings: {
        id: 'settings',
        title: 'Settings',
        icon: '⚙️',
    },
    browser: {
        id: 'browser',
        title: 'Browser',
        icon: '🌐',
    },
    explorer: {
        id: 'explorer',
        title: 'File Explorer',
        icon: '📁',
    },
};

export const getAppMetadataForFile = (filename: string): AppMetadata | null => {
    const ext = filename.split('.').pop()?.toLowerCase();
    switch (ext) {
        case 'txt':
        case 'md':
        case 'json':
            return APP_METADATA.notepad;
        case 'html':
        case 'url':
            return APP_METADATA.browser;
        default:
            return null;
    }
};
