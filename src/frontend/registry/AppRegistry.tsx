import React from 'react';
import { Notepad } from '../apps/Notepad';
import { Settings } from '../apps/Settings';
import { Browser } from '../apps/Browser';
import { FileExplorer } from '../apps/FileExplorer';

export const APP_REGISTRY: Record<string, React.ComponentType> = {
    'notepad': Notepad,
    'settings': Settings,
    'browser': Browser,
    'explorer': FileExplorer
};

export const getComponentForApp = (appId: string): React.ReactNode => {
    const Component = APP_REGISTRY[appId];
    return Component ? <Component /> : <div>App not found: {appId}</div>;
};
