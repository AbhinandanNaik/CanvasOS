export type FileSystemNodeType = 'file' | 'directory';

export interface FileSystemNode {
    id: string;
    name: string;
    type: FileSystemNodeType;
    parentId: string | null;
    createdAt: number;
    updatedAt: number;
}

export interface FileNode extends FileSystemNode {
    type: 'file';
    content: string;
}

export interface DirectoryNode extends FileSystemNode {
    type: 'directory';
    children: string[]; // IDs of children
}
