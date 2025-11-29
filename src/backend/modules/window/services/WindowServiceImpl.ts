import type { IWindowService } from './IWindowService';
import type { WindowModel } from '../models/WindowModel';
import type { CreateWindowDto, UpdateWindowDto } from '../dtos/WindowDtos';

export class WindowServiceImpl implements IWindowService {
    private windows: WindowModel[] = [];
    private listeners: ((windows: WindowModel[]) => void)[] = [];

    private notifyListeners() {
        this.listeners.forEach(listener => listener([...this.windows]));
    }

    private getNextZIndex(): number {
        const maxZ = Math.max(0, ...this.windows.map(w => w.zIndex));
        return maxZ + 1;
    }

    getWindows(): WindowModel[] {
        return [...this.windows];
    }

    getWindow(id: string): WindowModel | undefined {
        return this.windows.find(w => w.id === id);
    }

    openWindow(dto: CreateWindowDto): void {
        const existing = this.windows.find(w => w.id === dto.id);
        if (existing) {
            this.updateWindow(dto.id, { isMinimized: false, zIndex: this.getNextZIndex() });
            return;
        }

        const offset = this.windows.length * 30;
        const newWindow: WindowModel = {
            id: dto.id,
            title: dto.title,
            appId: dto.appId,
            zIndex: this.getNextZIndex(),
            isMinimized: false,
            isMaximized: false,
            position: dto.initialPosition || { x: 100 + offset, y: 100 + offset },
            size: dto.initialSize || { width: 600, height: 400 },
            props: dto.props,
        };

        this.windows = [...this.windows, newWindow];
        this.notifyListeners();
    }

    closeWindow(id: string): void {
        this.windows = this.windows.filter(w => w.id !== id);
        this.notifyListeners();
    }

    updateWindow(id: string, dto: UpdateWindowDto): void {
        this.windows = this.windows.map(w => {
            if (w.id === id) {
                return { ...w, ...dto };
            }
            return w;
        });
        this.notifyListeners();
    }

    focusWindow(id: string): void {
        this.updateWindow(id, { zIndex: this.getNextZIndex() });
    }

    subscribe(listener: (windows: WindowModel[]) => void): () => void {
        this.listeners.push(listener);
        listener([...this.windows]); // Initial state
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }
}
