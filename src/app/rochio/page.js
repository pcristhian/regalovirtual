'use client';

import { useEffect, useState, useRef } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import AOS from 'aos';
import 'aos/dist/aos.css';
import BackgroundMusic from './components/BackgroundMusic';
import Link from 'next/link';

export default function RocioPage() {
    const [volume, setVolume] = useState(0.3);
    const scrollIntervalRef = useRef(null);
    const inactivityTimerRef = useRef(null);
    const lastInteractionRef = useRef(Date.now());

    useEffect(() => {
        // Inicializa AOS
        AOS.init({
            duration: 800,
            once: false,
            easing: 'ease-in-out-quad'
        });

        // Configura el scroll automático
        const startAutoScroll = () => {
            if (scrollIntervalRef.current) {
                clearInterval(scrollIntervalRef.current);
            }

            scrollIntervalRef.current = setInterval(() => {
                // Verificar si hemos llegado al final de la página
                if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight) {
                    clearInterval(scrollIntervalRef.current);
                    return;
                }

                window.scrollBy({
                    top: 1,
                    behavior: 'smooth'
                });
            }, 50);
        };

        // Función para manejar la inactividad
        const checkInactivity = () => {
            const now = Date.now();
            const timeSinceLastInteraction = now - lastInteractionRef.current;

            // Si han pasado 5 segundos sin interacción, reanudar el scroll
            if (timeSinceLastInteraction > 3000 && !scrollIntervalRef.current) {
                startAutoScroll();
            }
        };

        // Iniciar el scroll automático al cargar
        startAutoScroll();

        // Verificar inactividad cada segundo
        inactivityTimerRef.current = setInterval(checkInactivity, 1000);

        // Limpiar los intervalos al desmontar
        return () => {
            if (scrollIntervalRef.current) {
                clearInterval(scrollIntervalRef.current);
            }
            if (inactivityTimerRef.current) {
                clearInterval(inactivityTimerRef.current);
            }
        };
    }, []);

    // Pausar el scroll al interactuar con la página y registrar la última interacción
    const handleInteraction = () => {
        lastInteractionRef.current = Date.now();

        if (scrollIntervalRef.current) {
            clearInterval(scrollIntervalRef.current);
            scrollIntervalRef.current = null;
        }
    };

    return (
        <>
            <Head>
                <title>¡Feliz Cumpleaños Rocío!</title>
                <meta name="description" content="Un mensaje especial para el cumpleaños de Rocío" />
            </Head>

            <div
                className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-100 py-20 px-4"
                onMouseMove={handleInteraction}
                onTouchStart={handleInteraction}
                onWheel={handleInteraction}
            >
                <BackgroundMusic
                    src="/music/musica1.mp3"
                    volume={volume}
                />

                {/* Sección 1: Título animado */}
                <section className="max-w-4xl mx-auto text-center mb-20 pt-16">
                    <h1
                        className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 font-dancing"
                        data-aos="fade-down"
                        data-aos-delay="100"

                    >
                        ¡Feliz Cumpleaños <span className="text-red-600">Rocío</span>!
                    </h1>
                    <p
                        className="text-xl text-blue-500"
                        data-aos="fade-up"
                        data-aos-delay="200"
                    >
                        Dia especial para celebrar <br />
                        <span className='text-3xl text-red-500 font-bold font-dancing'>06 / 08</span>
                    </p>
                </section>

                {/* Sección 2: Mensaje especial */}
                <section className="max-w-2xl mx-auto mb-20">
                    <div
                        className="bg-white rounded-2xl shadow-xl p-8"
                        data-aos="zoom-in"
                    >
                        <div className="text-center">
                            <Image
                                src="/img/entregaPastel.jpg" // Reemplaza con una imagen de pastel
                                alt="Pastel de cumpleaños"
                                width={150}
                                height={150}
                                className="mx-auto mb-6"
                            />
                            <h2 className="text-3xl font-bold text-pink-600 mb-4">Para la persona más especial</h2>
                            <p className="text-gray-700 text-lg">
                                Hoy el universo se detiene para celebrar el día en que llegaste a este mundo.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Sección 3: Razones por las que es especial */}
                <section className="max-w-2xl mx-auto mb-20">
                    <div
                        className="bg-white rounded-2xl shadow-xl p-8"
                        data-aos="flip-up"
                    >
                        <h2 className="text-3xl font-bold text-purple-900 mb-6 text-center">
                            <span className="text-pink-600">10 Razones</span> por las que eres increíble
                        </h2>
                        <ol className="list-decimal pl-6 space-y-3 text-sky-800">
                            <li data-aos="fade-right">Tu sonrisa ilumina hasta el día más gris</li>
                            <li data-aos="fade-right" data-aos-delay="100">Tienes un corazón lleno de amor para dar</li>
                            <li data-aos="fade-right" data-aos-delay="200">Eres la persona más auténtica que conozco</li>
                            <li data-aos="fade-right" data-aos-delay="300">Tu energía positiva es contagiosa</li>
                            <li data-aos="fade-right" data-aos-delay="400">Eres fuerte incluso en los momentos difíciles</li>
                            <li data-aos="fade-right" data-aos-delay="500">Tienes una forma única de hacer sentir especial a los demás</li>
                            <li data-aos="fade-right" data-aos-delay="600">Tu creatividad siempre me sorprende</li>
                            <li data-aos="fade-right" data-aos-delay="700">Eres inteligente, divertida y hermosa por dentro y por fuera ♡</li>
                            <li data-aos="fade-right" data-aos-delay="800">El mundo es mejor lugar porque estás en él</li>
                            <li data-aos="fade-right" data-aos-delay="900">Simplemente por ser tú, la maravillosa persona que eres</li>
                        </ol>
                    </div>
                </section>

                {/* Sección 4: Video con mensaje */}
                <section className="max-w-2xl mx-auto mb-20">
                    <div
                        className="bg-white rounded-2xl shadow-2xl p-8"
                        data-aos="fade-up"
                    >
                        {/* <video
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="w-full"
                            poster="/video-poster.jpg"
                            preload="metadata"
                        >
                            <source src="/rocio-video.mp4" type="video/mp4" />
                            <source src="/rocio-video.webm" type="video/webm" />
                        </video> */}
                        <Image
                            src="/img/dream.png" // Reemplaza con una imagen de pastel
                            alt="Pastel de cumpleaños"
                            width={150}
                            height={150}
                            className="mx-auto mb-6 w-full"
                        />
                        <div className="p-6">
                            <h2 className="text-2xl font-bold text-pink-600 mb-3 text-center">
                                Un mensaje para ti
                            </h2>
                            <p className="text-sky-700 text-center">
                                "Que este nuevo año de vida esté lleno de sueños cumplidos, momentos inolvidables y todo el amor que mereces."
                            </p>
                        </div>
                    </div>
                </section>

                {/* Sección 5: Mensaje de deseo */}
                <section className="max-w-2xl mx-auto mb-20">
                    <div
                        className="bg-white rounded-2xl shadow-xl p-8"
                        data-aos="zoom-in"
                    >
                        <div className="text-center">
                            <h2 className="text-3xl font-bold text-purple-900 mb-6">Mi deseo para ti</h2>
                            <p className="text-pink-600 text-xl italic mb-4">
                                "Que cada día de este nuevo año te traiga alegría, éxito y momentos que atesorar."
                            </p>
                            <p className="text-sky-700">
                                Eres una persona extraordinaria y mereces toda la felicidad del mundo. Que este cumpleaños sea el comienzo de tu mejor año hasta ahora.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Sección 6: Cierre */}
                <section className="max-w-2xl mx-auto mb-10">
                    <div
                        className="bg-gradient-to-r from-sky-500 to-blue-600 rounded-2xl shadow-xl p-8 text-white text-center"
                        data-aos="fade-up"
                    >
                        <h2 className="text-4xl font-bold mb-6">¡Cumpleaños Feliz!</h2>
                        <p className="text-xl mb-4">
                            Gracias por existir y por ser quien eres.
                        </p>
                        <p className="text-2xl">
                            Con todo mi cariño,<br />
                            <span className="font-dancing text-5xl">Cristhian</span>

                            {/* Resto del contenido de tu sección... */}

                            <Link
                                href="/romcio"
                                className="mx-auto mt-3 flex items-center justify-center gap-2 w-full max-w-xs py-3 px-6 bg-white/20 rounded-full hover:bg-white/30 transition-all"
                            >
                                {/* GIF animado */}
                                <img
                                    src="/gif/confetti_boton.gif"
                                    alt="Confeti animado"
                                    className="h-10 w-10 object-contain"
                                />
                                <span className="text-lg font-medium">Ver Mural →</span>
                            </Link>
                        </p>
                    </div>
                </section> {/* Sección 7: Cierre */}
            </div>

            <style jsx>{`
                @keyframes float {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                    100% { transform: translateY(0px); }
                }
                .floating {
                    animation: float 3s ease-in-out infinite;
                }
            `}</style>

        </>
    );
}