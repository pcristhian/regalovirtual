import { useEffect, useRef } from 'react';

const BackgroundMusic = ({ src, volume = 0.3 }) => {
    const audioRef = useRef(null);

    useEffect(() => {
        const audio = audioRef.current;

        if (audio) {
            audio.volume = volume;
            audio.loop = true;

            // Intentar reproducir automáticamente
            const playPromise = audio.play();

            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    console.log('Reproducción automática prevenida:', error);
                    // Podrías mostrar un botón para iniciar manualmente
                });
            }
        }

        // Manejar visibilidad del documento
        const handleVisibilityChange = () => {
            if (!audio) return;
            if (document.hidden) {
                audio.pause();
            } else {
                audio.play().catch(err => {
                    console.log('No se pudo reanudar la música:', err);
                });
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);

        return () => {
            if (audio) {
                audio.pause();
            }
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, [src, volume]);

    return (
        <div style={{ display: 'none' }}>
            <audio ref={audioRef} src={src} />
        </div>
    );
};

export default BackgroundMusic;
