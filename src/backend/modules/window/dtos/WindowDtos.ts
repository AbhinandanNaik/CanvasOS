export interface CreateWindowDto {
    id: string;
    title: string;
    appId: string;
    initialPosition?: { x: number; y: number };
    initialSize?: { width: number; height: number };
    props?: Record<string, any>;
}

export interface UpdateWindowDto {
    position?: { x: number; y: number };
    size?: { width: number; height: number };
    title?: string;
    isMinimized?: boolean;
    isMaximized?: boolean;
    zIndex?: number;
}
