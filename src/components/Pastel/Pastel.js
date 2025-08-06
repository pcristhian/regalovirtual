"use client";
import styles from './Pastel.module.css';

export default function VideoCentrado() {
    return (
        <div className={styles.contenedorVideo}>
            <img
                src="/gif/pastel.gif" // Ruta a tu GIF
                alt="Banderines animados"
                className={styles.gifAnimado}
            />
        </div>
    );
}