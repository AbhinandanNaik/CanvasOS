import { useState, useEffect } from 'react';
import { useWindow } from '../context/WindowContext';

export const useWindowResize = (id: string, initialSize: { width: number; height: number }) => {
    const { focusWindow, updateWindowSize } = useWindow();
    const [isResizing, setIsResizing] = useState(false);
    const [resizeDirection, setResizeDirection] = useState<string | null>(null);
    const [currentSize, setCurrentSize] = useState(initialSize);
    const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, width: 0, height: 0 });

    useEffect(() => {
        if (!isResizing) {
            setCurrentSize(initialSize);
        }
    }, [initialSize, isResizing]);

    const handleResizeStart = (e: React.MouseEvent, direction: string) => {
        e.stopPropagation();
        focusWindow(id);
        setIsResizing(true);
        setResizeDirection(direction);
        setResizeStart({
            x: e.clientX,
            y: e.clientY,
            width: currentSize.width,
            height: currentSize.height
        });
    };

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (isResizing && resizeDirection) {
                const dx = e.clientX - resizeStart.x;
                const dy = e.clientY - resizeStart.y;

                let newWidth = resizeStart.width;
                let newHeight = resizeStart.height;

                if (resizeDirection.includes('e')) newWidth = Math.max(200, resizeStart.width + dx);
                if (resizeDirection.includes('s')) newHeight = Math.max(100, resizeStart.height + dy);

                setCurrentSize({ width: newWidth, height: newHeight });
            }
        };

        const handleMouseUp = () => {
            if (isResizing) {
                setIsResizing(false);
                setResizeDirection(null);
                updateWindowSize(id, currentSize.width, currentSize.height);
            }
        };

        if (isResizing) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isResizing, resizeDirection, resizeStart, id, currentSize, updateWindowSize]);

    return {
        size: currentSize,
        handleResizeStart,
        isResizing
    };
};
