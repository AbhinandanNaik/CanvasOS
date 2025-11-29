import React, { createContext, useContext, useState, useEffect } from 'react';

interface SettingsContextType {
    wallpaper: string;
    setWallpaper: (url: string) => void;
    theme: 'light' | 'dark';
    setTheme: (theme: 'light' | 'dark') => void;
}

const defaultWallpaper = 'https://images.unsplash.com/photo-1477346611705-65d1883cee1e?auto=format&fit=crop&w=1920&q=80';

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const useSettings = () => {
    const context = useContext(SettingsContext);
    if (!context) {
        throw new Error('useSettings must be used within a SettingsProvider');
    }
    return context;
};

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [wallpaper, setWallpaperState] = useState(defaultWallpaper);
    const [theme, setThemeState] = useState<'light' | 'dark'>('dark');

    useEffect(() => {
        const savedWallpaper = localStorage.getItem('canvas_os_wallpaper');
        if (savedWallpaper) setWallpaperState(savedWallpaper);

        const savedTheme = localStorage.getItem('canvas_os_theme') as 'light' | 'dark';
        if (savedTheme) setThemeState(savedTheme);
    }, []);

    const setWallpaper = (url: string) => {
        setWallpaperState(url);
        localStorage.setItem('canvas_os_wallpaper', url);
    };

    const setTheme = (newTheme: 'light' | 'dark') => {
        setThemeState(newTheme);
        localStorage.setItem('canvas_os_theme', newTheme);
        // Apply theme to document
        document.documentElement.setAttribute('data-theme', newTheme);
    };

    return (
        <SettingsContext.Provider value={{ wallpaper, setWallpaper, theme, setTheme }}>
            {children}
        </SettingsContext.Provider>
    );
};
