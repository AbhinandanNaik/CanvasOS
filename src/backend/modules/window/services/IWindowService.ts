import type { WindowModel } from '../models/WindowModel';
import type { CreateWindowDto, UpdateWindowDto } from '../dtos/WindowDtos';

export interface IWindowService {
    getWindows(): WindowModel[];
    getWindow(id: string): WindowModel | undefined;
    openWindow(dto: CreateWindowDto): void;
    closeWindow(id: string): void;
    updateWindow(id: string, dto: UpdateWindowDto): void;
    focusWindow(id: string): void;
    subscribe(listener: (windows: WindowModel[]) => void): () => void;
}
