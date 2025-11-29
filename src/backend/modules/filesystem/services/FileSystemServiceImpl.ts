import type { IFileSystemService } from './IFileSystemService';
import type { FileNode, DirectoryNode, FileSystemNode } from '../models/FileSystemModels';

export class FileSystemServiceImpl implements IFileSystemService {
    private nodes: Map<string, FileSystemNode> = new Map();
    private rootId: string = 'root';

    constructor() {
        // Try to load from LocalStorage
        this.load();

        if (this.nodes.size === 0) {
            // Initialize Root if empty
            const root: DirectoryNode = {
                id: this.rootId,
                name: '',
                type: 'directory',
                parentId: null,
                children: [],
                createdAt: Date.now(),
                updatedAt: Date.now(),
            };
            this.nodes.set(this.rootId, root);

            // Create Default Folders
            this.createDirectory('/Desktop');
            this.createDirectory('/Documents');
            this.save();
        }
    }

    private save() {
        try {
            const serialized = JSON.stringify(Array.from(this.nodes.entries()));
            localStorage.setItem('canvas_os_vfs', serialized);
        } catch (e) {
            console.error('Failed to save VFS to LocalStorage', e);
        }
    }

    private load() {
        try {
            const serialized = localStorage.getItem('canvas_os_vfs');
            if (serialized) {
                const entries = JSON.parse(serialized);
                if (Array.isArray(entries)) {
                    this.nodes = new Map(entries);
                } else {
                    console.warn('Invalid VFS data in LocalStorage, resetting.');
                    this.nodes = new Map();
                }
            }
        } catch (e) {
            console.error('Failed to load VFS from LocalStorage', e);
            this.nodes = new Map();
        }
    }

    private resolvePath(path: string): string[] {
        return path.split('/').filter(p => p.length > 0);
    }

    private findNodeByPath(path: string): FileSystemNode | null {
        if (path === '/' || path === '') return this.nodes.get(this.rootId)!;

        const parts = this.resolvePath(path);
        let currentNode = this.nodes.get(this.rootId) as DirectoryNode;

        for (const part of parts) {
            if (currentNode.type !== 'directory') return null;

            const childId = currentNode.children.find(id => this.nodes.get(id)?.name === part);
            if (!childId) return null;

            currentNode = this.nodes.get(childId) as DirectoryNode;
        }

        return currentNode;
    }

    readFile(path: string): FileNode | null {
        const node = this.findNodeByPath(path);
        if (node && node.type === 'file') {
            return node as FileNode;
        }
        return null;
    }

    writeFile(path: string, content: string): FileNode {
        const parts = this.resolvePath(path);
        const fileName = parts.pop();
        if (!fileName) throw new Error('Invalid path');

        const parentPath = '/' + parts.join('/');
        let parentNode = this.findNodeByPath(parentPath);

        if (!parentNode) {
            parentNode = this.createDirectory(parentPath);
        }

        if (parentNode.type !== 'directory') throw new Error('Parent is not a directory');

        // Check if file exists
        const existingChildId = (parentNode as DirectoryNode).children.find(id => this.nodes.get(id)?.name === fileName);

        if (existingChildId) {
            const existingNode = this.nodes.get(existingChildId);
            if (existingNode?.type === 'file') {
                const updatedNode: FileNode = {
                    ...(existingNode as FileNode),
                    content,
                    updatedAt: Date.now(),
                };
                this.nodes.set(existingChildId, updatedNode);
                this.save();
                return updatedNode;
            } else {
                throw new Error('Path exists and is not a file');
            }
        } else {
            // Create new file
            const newFile: FileNode = {
                id: crypto.randomUUID(),
                name: fileName,
                type: 'file',
                parentId: parentNode.id,
                content,
                createdAt: Date.now(),
                updatedAt: Date.now(),
            };
            this.nodes.set(newFile.id, newFile);
            (parentNode as DirectoryNode).children.push(newFile.id);
            this.save();
            return newFile;
        }
    }

    createDirectory(path: string): DirectoryNode {
        const parts = this.resolvePath(path);
        let currentNode = this.nodes.get(this.rootId) as DirectoryNode;

        for (const part of parts) {
            const childId = currentNode.children.find(id => this.nodes.get(id)?.name === part);
            if (childId) {
                const child = this.nodes.get(childId);
                if (child?.type === 'directory') {
                    currentNode = child as DirectoryNode;
                } else {
                    throw new Error(`Path component ${part} is not a directory`);
                }
            } else {
                // Create directory
                const newDir: DirectoryNode = {
                    id: crypto.randomUUID(),
                    name: part,
                    type: 'directory',
                    parentId: currentNode.id,
                    children: [],
                    createdAt: Date.now(),
                    updatedAt: Date.now(),
                };
                this.nodes.set(newDir.id, newDir);
                currentNode.children.push(newDir.id);
                currentNode = newDir;
                this.save();
            }
        }

        return currentNode;
    }

    delete(path: string): void {
        const node = this.findNodeByPath(path);
        if (!node || !node.parentId) return;

        const parent = this.nodes.get(node.parentId) as DirectoryNode;
        if (parent) {
            parent.children = parent.children.filter(id => id !== node.id);
            this.nodes.delete(node.id);
            this.save();
        }
    }

    listDirectory(path: string): FileSystemNode[] {
        const node = this.findNodeByPath(path);
        if (!node || node.type !== 'directory') {
            throw new Error(`Path not found or not a directory: ${path}`);
        }
        return (node as DirectoryNode).children
            .map(id => this.nodes.get(id))
            .filter((n): n is FileSystemNode => !!n);
    }

    getNodeById(id: string): FileSystemNode | undefined {
        return this.nodes.get(id);
    }

    exists(path: string): boolean {
        return !!this.findNodeByPath(path);
    }
}
