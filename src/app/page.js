import Confetti from '../components/Confetti/Confetti';
import Banderines from '../components/Banderines/Banderines';
import Pastel from '../components/Pastel/Pastel';
import Head from 'next/head';
import Link from 'next/link';

export default function BirthdayPage() {
  return (
    <>
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-sky-50 to-red-50">
        <Banderines />
        <Pastel />
        <Confetti />

        <div className="relative z-10 flex flex-col items-center justify-center h-screen px-4 mt-20">
          {/* Título con la nueva paleta */}
          <h1
            className="text-6xl md:text-8xl font-bold text-center mb-8"
            style={{
              fontFamily: "'Dancing Script', cursive",
              color: '#DC2626', // Rojo vibrante
              textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
              background: 'linear-gradient(to right, #0891b2, #dc2626)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            ¡Feliz Cumpleaños!
          </h1>


          {/* Botón con la nueva paleta */}
          <div className="mt-auto pb-6">
            <Link
              href="/rochio"
              className="fixed bottom-5 w-max items-center h-20 transform -translate-x-1/2 bg-sky-800 hover:bg-sky-300
               text-white font-medium py-3 px-8 rounded-full text-lg shadow-xl transition-all 
                border-red-500 flex"
              style={{
                fontFamily: "'Dancing Script', cursive",
                color: '#DC2626', // Rojo vibrante
                textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
                background: 'linear-gradient(to right, #0891b2, #dc2626)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              {/* GIF añadido aquí */}
              <img
                src="/gif/confetti_boton.gif"
                alt="confetti"
                className="h-24 w-24 transform -translate-y-3.5 object-contain"
              />
              Iniciar Detalle
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}