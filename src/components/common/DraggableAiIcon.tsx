import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export const DraggableAiIcon = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [position, setPosition] = useState({ x: window.innerWidth - 80, y: window.innerHeight - 80 });
    const [isDragging, setIsDragging] = useState(false);
    const dragRef = useRef<HTMLDivElement>(null);
    const offsetRef = useRef({ x: 0, y: 0 });

    const handleMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true);
        if (dragRef.current) {
            const rect = dragRef.current.getBoundingClientRect();
            offsetRef.current = {
                x: e.clientX - rect.left,
                y: e.clientY - rect.top
            };
        }
    };

    const handleClick = () => {
        if (!isDragging) { // Simple check, but dragging logic handles movement
             navigate('/ai-assistant');
        }
    };

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (isDragging) {
                setPosition({
                    x: e.clientX - offsetRef.current.x,
                    y: e.clientY - offsetRef.current.y
                });
            }
        };

        const handleMouseUp = () => {
            if (isDragging) {
                setIsDragging(false);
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
    }, [isDragging]);

    // Ensure icon stays within bounds on resize (optional optimization)
    
    // Distinguish click from drag
    const [startPos, setStartPos] = useState({ x: 0, y: 0 });
    const onMouseDownWrapper = (e: React.MouseEvent) => {
        setStartPos({ x: e.clientX, y: e.clientY });
        handleMouseDown(e);
    };

    const onMouseUpWrapper = (e: React.MouseEvent) => {
        const dist = Math.sqrt(Math.pow(e.clientX - startPos.x, 2) + Math.pow(e.clientY - startPos.y, 2));
        if (dist < 5) { // Threshold for click vs drag
             navigate('/ai-assistant');
        }
    };

    if (location.pathname === '/ai-assistant') {
        return null;
    }

    return (
        <div 
            ref={dragRef}
            className="fixed z-[100] cursor-pointer hover:scale-105 transition-transform touch-none select-none"
            style={{ 
                left: position.x, 
                top: position.y,
                cursor: isDragging ? 'grabbing' : 'pointer'
            }}
            onMouseDown={onMouseDownWrapper}
            onMouseUp={onMouseUpWrapper}
        >
            <div className="relative group">
                <div className="absolute inset-0 bg-blue-400 rounded-full blur opacity-40 group-hover:opacity-60 transition-opacity animate-pulse"></div>
                <img 
                    src="/icon.png" 
                    alt="AI Assistant" 
                    className="w-14 h-14 rounded-full shadow-lg border-2 border-white bg-white object-contain relative z-10"
                    draggable={false}
                />
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white z-20"></div>
            </div>
        </div>
    );
};
