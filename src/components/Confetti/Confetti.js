"use client";
import { useEffect, useState } from 'react';
import styles from './Confetti.module.css';

export default function MixedConfetti() {
    const [particles, setParticles] = useState([]);

    useEffect(() => {
        const particleCount = 80; // Total de partículas
        const heartsRatio = 0.2; // 30% serán corazones

        setParticles(
            Array.from({ length: particleCount }).map((_, i) => {
                const isHeart = Math.random() < heartsRatio;
                const size = isHeart
                    ? `${Math.random() * 0.5 + 0.4}rem` // Corazones más grandes
                    : `${Math.random() * 0.3 + 0.2}rem`; // Confeti más pequeño

                return {
                    id: i,
                    left: `${Math.random() * 100}vw`,
                    startY: `${100 + Math.random() * 20}vh`,
                    color: isHeart
                        ? `hsl(${Math.random() * 60 + 340}, 100%, 65%)` // Rosados/rojos
                        : `hsl(${Math.random() * 360}, 100%, 75%)`, // Colores aleatorios
                    size,
                    duration: `${Math.random() * 3 + 5}s`,
                    delay: `${Math.random() * 5}s`,
                    isHeart
                };
            })
        );
    }, []);

    return (
        <div className={styles.particleContainer}>
            {particles.map((particle) => (
                <div
                    key={particle.id}
                    className={`${styles.particle} ${particle.isHeart ? styles.heart : styles.circle}`}
                    style={{
                        '--particle-left': particle.left,
                        '--particle-start': particle.startY,
                        '--particle-color': particle.color,
                        '--particle-size': particle.size,
                        '--animation-duration': particle.duration,
                        '--animation-delay': particle.delay
                    }}
                >
                    {particle.isHeart && (
                        <>
                            <div className={styles.heartShape}></div>
                            <div className={styles.heartString}></div>
                        </>
                    )}
                </div>
            ))}
        </div>
    );
}