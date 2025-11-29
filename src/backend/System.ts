import { WindowController } from './modules/window/controllers/WindowController';
import { WindowServiceImpl } from './modules/window/services/WindowServiceImpl';
import { FileSystemServiceImpl } from './modules/filesystem/services/FileSystemServiceImpl';

export class System {
    public readonly windowController: WindowController;
    public readonly windowService: WindowServiceImpl;
    public readonly fileSystemService: FileSystemServiceImpl;

    constructor() {
        // Initialize Services
        this.windowService = new WindowServiceImpl();
        this.fileSystemService = new FileSystemServiceImpl();

        // Initialize Controllers
        this.windowController = new WindowController(this.windowService);
    }
}
