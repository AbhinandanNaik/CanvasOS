import type { FileNode, DirectoryNode, FileSystemNode } from '../models/FileSystemModels';

export interface IFileSystemService {
    readFile(path: string): FileNode | null;
    writeFile(path: string, content: string): FileNode;
    createDirectory(path: string): DirectoryNode;
    delete(path: string): void;
    listDirectory(path: string): FileSystemNode[];
    getNodeById(id: string): FileSystemNode | undefined;
    exists(path: string): boolean;
}
