export interface WindowModel {
    id: string;
    title: string;
    appId: string; // Replaces 'component'
    zIndex: number;
    isMinimized: boolean;
    isMaximized: boolean;
    position: { x: number; y: number };
    size: { width: number; height: number };
    props?: Record<string, any>;
}
