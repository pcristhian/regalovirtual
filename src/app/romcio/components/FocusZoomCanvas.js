import { useState, useRef, useEffect } from 'react';

export default function FocusZoomCanvas({ children, focusOn }) {
    const [transform, setTransform] = useState({
        scale: 3,
        x: 0,
        y: 0
    });
    const canvasRef = useRef(null);
    const touchStartRef = useRef(null);
    const initialDistanceRef = useRef(null);

    // Enfocar al card específico al cargar
    useEffect(() => {
        if (focusOn) {
            const viewportWidth = window.innerWidth;
            const viewportHeight = window.innerHeight;

            // Calcular posición centrada
            const targetX = -focusOn.x + viewportWidth / 2 - 100;
            const targetY = -focusOn.y + viewportHeight / 2 - 100;

            // Animación suave al enfoque inicial
            setTimeout(() => {
                setTransform({
                    scale: 0.99, // Zoom moderado
                    x: targetX,
                    y: targetY
                });
            }, 300);
        }
    }, [focusOn]);

    // Manejo de toques (igual que antes)
    const handleTouchStart = (e) => {
        if (e.touches.length === 2) {
            const touch1 = e.touches[0];
            const touch2 = e.touches[1];
            initialDistanceRef.current = Math.hypot(
                touch2.clientX - touch1.clientX,
                touch2.clientY - touch1.clientY
            );
        } else if (e.touches.length === 1) {
            touchStartRef.current = {
                x: e.touches[0].clientX - transform.x,
                y: e.touches[0].clientY - transform.y
            };
        }
    };

    const handleTouchMove = (e) => {
        e.preventDefault();
        if (e.touches.length === 2 && initialDistanceRef.current) {
            const touch1 = e.touches[0];
            const touch2 = e.touches[1];
            const currentDistance = Math.hypot(
                touch2.clientX - touch1.clientX,
                touch2.clientY - touch1.clientY
            );

            const newScale = transform.scale * (currentDistance / initialDistanceRef.current);
            const clampedScale = Math.max(0.5, Math.min(3, newScale));

            const centerX = (touch1.clientX + touch2.clientX) / 2;
            const centerY = (touch1.clientY + touch2.clientY) / 2;

            const scaleRatio = 1 - clampedScale / transform.scale;
            const newX = transform.x + (centerX - transform.x) * scaleRatio;
            const newY = transform.y + (centerY - transform.y) * scaleRatio;

            setTransform({
                scale: clampedScale,
                x: newX,
                y: newY
            });

            initialDistanceRef.current = currentDistance;
        } else if (e.touches.length === 1 && touchStartRef.current) {
            setTransform({
                ...transform,
                x: e.touches[0].clientX - touchStartRef.current.x,
                y: e.touches[0].clientY - touchStartRef.current.y
            });
        }
    };

    const handleTouchEnd = () => {
        touchStartRef.current = null;
        initialDistanceRef.current = null;
    };

    return (
        <div className="relative w-full h-screen overflow-hidden bg-gray-100 touch-none">
            <div
                ref={canvasRef}
                className="w-[2000%] h-[1000%] origin-top-left transition-transform duration-500 ease-out"
                style={{
                    transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`,
                    backgroundSize: '30px 30px',
                    backgroundImage: `
            linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0,0,0,0.05) 1px, transparent 1px)
          `
                }}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
            >
                {children}
            </div>

            <div className={`fixed bottom-4 left-4 bg-black bg-opacity-70 text-white px-3 py-1 rounded-full text-sm transition-opacity duration-300 ${transform.scale !== 1 ? 'opacity-100' : 'opacity-0'
                }`}>
                Zoom: {Math.round(transform.scale * 100)}%
            </div>
        </div>
    );
}