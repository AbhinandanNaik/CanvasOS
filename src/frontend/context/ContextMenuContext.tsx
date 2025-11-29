import React, { createContext, useContext, useState, useCallback } from 'react';

export interface ContextMenuItem {
    label: string;
    action: () => void;
    shortcut?: string;
    danger?: boolean;
}

interface ContextMenuContextType {
    visible: boolean;
    x: number;
    y: number;
    items: ContextMenuItem[];
    showContextMenu: (x: number, y: number, items: ContextMenuItem[]) => void;
    hideContextMenu: () => void;
}

const ContextMenuContext = createContext<ContextMenuContextType | undefined>(undefined);

export const useContextMenu = () => {
    const context = useContext(ContextMenuContext);
    if (!context) {
        throw new Error('useContextMenu must be used within a ContextMenuProvider');
    }
    return context;
};

export const ContextMenuProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [visible, setVisible] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [items, setItems] = useState<ContextMenuItem[]>([]);

    const showContextMenu = useCallback((x: number, y: number, newItems: ContextMenuItem[]) => {
        setPosition({ x, y });
        setItems(newItems);
        setVisible(true);
    }, []);

    const hideContextMenu = useCallback(() => {
        setVisible(false);
    }, []);

    return (
        <ContextMenuContext.Provider value={{
            visible,
            x: position.x,
            y: position.y,
            items,
            showContextMenu,
            hideContextMenu
        }}>
            {children}
        </ContextMenuContext.Provider>
    );
};
