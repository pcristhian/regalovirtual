'use client';

import { useRef } from 'react';
import Link from 'next/link';

const ParticleButton = ({
    text = "Continuar",
    href = "/siguiente-pagina",
    videoSrc = "/video/confetti_boton.mp4",
    className = ""
}) => {
    const videoRef = useRef(null);

    const handleClick = (e) => {
        e.preventDefault();

        // Reproducir el video
        if (videoRef.current) {
            videoRef.current.currentTime = 0; // Reiniciar
            videoRef.current.play().catch(e => console.log("Autoplay prevented:", e));
        }

        // Redirigir cuando termine el video o después de 2 segundos
        const redirect = () => {
            window.location.href = href;
        };

        if (videoRef.current) {
            videoRef.current.onended = redirect;
        } else {
            setTimeout(redirect, 2000);
        }
    };

    return (
        <div className={`flex items-center gap-3 ${className}`}>
            {/* Video pequeño (oculto hasta interactuar) */}
            <div className="relative w-12 h-12 overflow-hidden rounded-md">
                <video
                    ref={videoRef}
                    src={videoSrc}
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                    style={{ display: 'none' }}
                />
            </div>

            {/* Botón/Link */}
            <Link
                href={href}
                onClick={handleClick}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-300"
            >
                {text}
            </Link>
        </div>
    );
};

export default ParticleButton;