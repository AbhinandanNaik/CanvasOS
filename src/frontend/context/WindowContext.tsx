import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { WindowModel } from '../../backend/modules/window/models/WindowModel';
import { getComponentForApp } from '../registry/AppRegistry';
import { useSystem } from './SystemContext';

interface WindowContextType {
    windows: WindowModel[];
    activeWindowId: string | null;
    openWindow: (id: string, title: string, appId: string) => void;
    closeWindow: (id: string) => void;
    focusWindow: (id: string) => void;
    minimizeWindow: (id: string) => void;
    maximizeWindow: (id: string) => void;
    restoreWindow: (id: string) => void;
    toggleMaximizeWindow: (id: string) => void;
    updateWindowPosition: (id: string, x: number, y: number) => void;
    updateWindowSize: (id: string, width: number, height: number) => void;
    getComponent: (appId: string) => ReactNode;
}

const WindowContext = createContext<WindowContextType | undefined>(undefined);

export const useWindow = () => {
    const context = useContext(WindowContext);
    if (!context) {
        throw new Error('useWindow must be used within a WindowProvider');
    }
    return context;
};

export const WindowProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { windowController, windowService } = useSystem();
    const [windows, setWindows] = useState<WindowModel[]>([]);
    const [activeWindowId, setActiveWindowId] = useState<string | null>(null);

    useEffect(() => {
        const unsubscribe = windowService.subscribe((updatedWindows) => {
            setWindows(updatedWindows);
            // Simple active window logic: assume the one with highest zIndex is active
            if (updatedWindows.length > 0) {
                const maxZ = Math.max(...updatedWindows.map(w => w.zIndex));
                const active = updatedWindows.find(w => w.zIndex === maxZ);
                setActiveWindowId(active ? active.id : null);
            } else {
                setActiveWindowId(null);
            }
        });
        return unsubscribe;
    }, [windowService]);

    const openWindow = (id: string, title: string, appId: string) => {
        windowController.open({ id, title, appId });
    };

    const closeWindow = (id: string) => {
        windowController.close(id);
    };

    const focusWindow = (id: string) => {
        windowController.focus(id);
    };

    const minimizeWindow = (id: string) => {
        windowController.minimize(id);
    };

    const maximizeWindow = (id: string) => {
        windowController.maximize(id);
    };

    const restoreWindow = (id: string) => {
        windowController.restore(id);
    };

    const toggleMaximizeWindow = (id: string) => {
        windowController.toggleMaximize(id);
    };

    const updateWindowPosition = (id: string, x: number, y: number) => {
        windowController.move(id, x, y);
    };

    const updateWindowSize = (id: string, width: number, height: number) => {
        windowController.resize(id, width, height);
    };

    return (
        <WindowContext.Provider value={{
            windows,
            activeWindowId,
            openWindow,
            closeWindow,
            focusWindow,
            minimizeWindow,
            maximizeWindow,
            restoreWindow,
            toggleMaximizeWindow,
            updateWindowPosition,
            updateWindowSize,
            getComponent: getComponentForApp
        }}>
            {children}
        </WindowContext.Provider>
    );
};
