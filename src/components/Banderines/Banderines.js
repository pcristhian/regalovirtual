"use client";
import styles from './Banderines.module.css';

export default function Banderines() {
    return (
        <div className={styles.contenedor}>
            <img
                src="/gif/banderines.gif" // Ruta a tu GIF
                alt="Banderines animados"
                className={styles.gifAnimado}
            />
        </div>
    );
}