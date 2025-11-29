import { useState, useEffect } from 'react';
import { useWindow } from '../context/WindowContext';

export const useWindowDrag = (id: string, initialPosition: { x: number; y: number }) => {
    const { focusWindow, updateWindowPosition } = useWindow();
    const [isDragging, setIsDragging] = useState(false);
    const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
    const [currentPosition, setCurrentPosition] = useState(initialPosition);

    useEffect(() => {
        if (!isDragging) {
            setCurrentPosition(initialPosition);
        }
    }, [initialPosition, isDragging]);

    const handleMouseDown = (e: React.MouseEvent) => {
        e.stopPropagation();
        focusWindow(id);
        setIsDragging(true);
        setDragOffset({
            x: e.clientX - currentPosition.x,
            y: e.clientY - currentPosition.y
        });
    };

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (isDragging) {
                setCurrentPosition({
                    x: e.clientX - dragOffset.x,
                    y: e.clientY - dragOffset.y
                });
            }
        };

        const handleMouseUp = () => {
            if (isDragging) {
                setIsDragging(false);
                updateWindowPosition(id, currentPosition.x, currentPosition.y);
            }
        };

        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging, dragOffset, id, currentPosition, updateWindowPosition]);

    return {
        position: currentPosition,
        handleMouseDown,
        isDragging
    };
};
