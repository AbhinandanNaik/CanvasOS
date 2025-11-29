import React from 'react';
import { Notepad } from '../apps/Notepad';
import { Settings } from '../apps/Settings';
import { Browser } from '../apps/Browser';
import { FileExplorer } from '../apps/FileExplorer';
import { APP_METADATA } from './app-definitions';
import type { AppMetadata } from './app-definitions';

export interface AppDefinition extends AppMetadata {
    component: React.ReactNode;
}

export const APPS: Record<string, AppDefinition> = {
    notepad: {
        ...APP_METADATA.notepad,
        component: <Notepad />,
    },
    settings: {
        ...APP_METADATA.settings,
        component: <Settings />,
    },
    browser: {
        ...APP_METADATA.browser,
        component: <Browser />,
    },
    explorer: {
        ...APP_METADATA.explorer,
        component: <FileExplorer />,
    },
};

export const APP_LIST = Object.values(APPS);

