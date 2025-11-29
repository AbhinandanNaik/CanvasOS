import React, { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import { System } from '../../backend/System';

const SystemContext = createContext<System | null>(null);

export const useSystem = () => {
    const context = useContext(SystemContext);
    if (!context) {
        throw new Error('useSystem must be used within a SystemProvider');
    }
    return context;
};

interface SystemProviderProps {
    system: System;
    children: ReactNode;
}

export const SystemProvider: React.FC<SystemProviderProps> = ({ system, children }) => {
    return (
        <SystemContext.Provider value={system}>
            {children}
        </SystemContext.Provider>
    );
};
