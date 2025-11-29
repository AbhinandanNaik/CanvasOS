import type { IWindowService } from '../services/IWindowService';
import type { CreateWindowDto } from '../dtos/WindowDtos';

export class WindowController {
    private windowService: IWindowService;

    constructor(windowService: IWindowService) {
        this.windowService = windowService;
    }

    open(dto: CreateWindowDto) {
        // Validation logic could go here
        this.windowService.openWindow(dto);
    }

    close(id: string) {
        this.windowService.closeWindow(id);
    }

    focus(id: string) {
        this.windowService.focusWindow(id);
    }

    minimize(id: string) {
        this.windowService.updateWindow(id, { isMinimized: true });
    }

    maximize(id: string) {
        this.windowService.updateWindow(id, { isMaximized: true });
    }

    restore(id: string) {
        this.windowService.updateWindow(id, { isMaximized: false, isMinimized: false });
    }

    toggleMaximize(id: string) {
        const window = this.windowService.getWindows().find(w => w.id === id);
        if (window) {
            this.windowService.updateWindow(id, { isMaximized: !window.isMaximized });
        }
    }

    move(id: string, x: number, y: number) {
        this.windowService.updateWindow(id, { position: { x, y } });
    }

    resize(id: string, width: number, height: number) {
        this.windowService.updateWindow(id, { size: { width, height } });
    }
}
