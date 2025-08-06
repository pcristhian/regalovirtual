'use client';
import FocusZoomCanvas from './components/FocusZoomCanvas';
import ContentCard from './components/ContentCard';
import { useState } from 'react';
import BackgroundMusic from './components/BackgroundMusic';

// Íconos de ejemplo (puedes usar una librería como react-icons)
const ICONS = {
    project: '📌',

};
const imagenes = {
    foto1: "/imagenes/snoopy.gif",
    foto2: "/imagenes/abrazo.gif",
    logo: "/imagenes/logo.svg",
    fondo: "/imagenes/fondo.webp"
};
const media = {
    videoIntro: "/videos/snoopy.mp4"
};


const generateContentCards = () => {
    const cards = [];
    const rows = 9;  // Aumenta si necesitas más filas
    const cols = 9;  // Aumenta si necesitas más columnas
    const spacingX = 450;  // Aumenta el espacio horizontal (antes 400)
    const spacingY = 400;  // Aumenta el espacio vertical (antes 350)
    const offsetX = 2000;   // Margen inicial X (antes 600)
    const offsetY = 2000;   // Margen inicial Y (antes 600)

    const cardTypes = [
        {
            title: "3. Estudiosa",/**ya esta */
            content: "Muy pronto Comenzaran tus estudios y realmente creo que te ira super bien!",
            icon: ICONS.project,
            color: "bg-blue-50 border-blue-200",
            image: "/imagenes/Estudiando.jpg"
        },
        {
            title: "2. Doble Trabajo",/**ya esta */
            content: "Aunque personas como nosotros tenemos que trabajar y estudiar, es ese doble trabajo que nos ayudara mas adelante en la vida :)",
            icon: ICONS.project,
            color: "bg-green-50 border-green-200",
            image: "/imagenes/tranquila.jpg"
        },
        {
            title: "1. Cumpleaños Feliz", /**ya esta */
            content: "Hoy es un gran dia! \n Hoy hace no tantos años nacio una niña muy linda!\n",
            icon: ICONS.project,
            color: "bg-purple-50 border-purple-200",
            image: imagenes.foto1
        },
        {
            title: "4. Abrigate y Cuidate Mucho", /**ya esta */
            content: "Recuerda siempre abrigarte, nunca esta demas unas polainitas :,3",
            icon: ICONS.project,
            color: "bg-yellow-50 border-yellow-200",
            image: "/imagenes/pinguinoconfrio.jpg"
        },
        {
            title: "5. Buena Persona",/**ya esta */
            content: "Se que cuesta un poco tomar confianza pero el tiempo que te conozco has demostrado que tienes muy lindos sentimientos.",
            icon: ICONS.project,
            color: "bg-pink-50 border-pink-200",
            image: imagenes.foto2
        },
        {
            title: "6. Gustos",/**ya esta */
            content: "Algun dia podré escucharte cantar estoy seguro que tienes una gran voz",
            icon: ICONS.project,
            color: "bg-red-50 border-red-200",
            image: "/imagenes/musica.jpg"
        }, {
            title: "7. A por más",/**ya esta */
            content: "Por esta y por mas fechas importantes en tu vida!",
            icon: ICONS.project,
            color: "bg-orange-50 border-sky-200",
            image: "/imagenes/felisfeliz.jpg"
        },
        {
            title: "8. Enojar",/**ya esta */
            content: "Por nada del mundo te vayas a enojar si te molesto un rato o si no entiendo algo que dices, estoy aprendiendo a no correr por un simple malentendido.",
            icon: ICONS.project,
            color: "bg-indigo-50 border-orange-200",
            image: "/imagenes/enojar.jpg"
        },
        {
            title: "9. Sueños Cumplidos",/**ya esta */
            content: "Dentro de unos años queremos verte con un sueño cumplido, enseñando a pequeños y sobre todo siendo feliz haciendo lo que amas.",
            icon: ICONS.project,
            color: "bg-yellow-50 border-sky-200",
            image: "/imagenes/EstudiaFin.jpg"
        },
        {
            title: "9. Pasar Tiempo",/**ya esta */
            content: "Es divertido pasar tiempo contigo, es lindo escucharte y es emocionante poder verte de cerca.",
            icon: ICONS.project,
            color: "bg-teal-50 border-red-200",
            image: "/imagenes/lindo.jpg"
        },
        {
            title: "10. Guapasar ♡",/**ya esta */
            content: "Parece que muy pocas cosas en el mundo pueden hacerte ver cansada\n ¿sera que por eso te ves linda siempre?",
            icon: ICONS.project,
            color: "bg-red-50 border-red-200",
            image: "/imagenes/golbos.jpg"
        },
        {
            title: "11. Troste",/**ya esta */
            content: "No te pongas triste por demasiado tiempo o cosas sin importancia.. aveces solo necesitamos dormir un poco y comer mandarinas bajo el sol :,)",
            icon: ICONS.project,
            color: "bg-sky-50 border-blue-200",
            image: "/imagenes/troste.gif"
        },
        {
            title: "12. Mujer Fuerte",/**ya esta */
            content: "Rocio, la chica alegre y fuerte que conoci ♡",
            icon: ICONS.project,
            color: "bg-red-50 border-orange-200",
            image: "/imagenes/monito.jpg"
        },
        {
            title: "13. Trust me",/**ya esta */
            content: "Asi que ya sabes\n Estoy para momentos alegres, tristes, malos, buenos, y cuando aveces no son ninguno de ellos :,)",
            icon: ICONS.project,
            color: "bg-red-50 border-orange-200",
            image: "/imagenes/punguino.jpg"
        },
        {
            title: "14. Bebé",/**ya esta */
            content: "No podia faltar el gato ajaj\n La bebé que nos acompaña en nuestras charlas, congelandose aveces por querer que ambos estemos en el chat♡",
            icon: ICONS.project,
            color: "bg-red-50 border-orange-200",
            image: "/imagenes/gatonsio.jpg"
        }

    ];


    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            const cardType = cardTypes[(row + col) % cardTypes.length];
            const x = offsetX + col * spacingX + (row % 2 ? spacingX / 2 : 0);
            const y = offsetY + row * spacingY;

            cards.push({
                id: `card-${row}-${col}`,
                x,
                y,
                ...cardType,
                // Contenido adicional único para cada card
            });
        }
    }

    return cards;
};

export default function ContentZoomPage() {

    const cards = generateContentCards();
    const [selectedCard, setSelectedCard] = useState(null);

    // Elegimos enfocar el card principal al inicio (puedes cambiar el ID)
    const initialFocusCard = cards.find(card => card.content === "Hoy es un gran dia! \n Hoy hace no tantos años nacio una niña muy linda!\n") || cards[2];

    const handleSelectCard = (cardId) => {
        const card = cards.find(c => c.id === cardId);
        setSelectedCard(card);

        // Opcional: mover la vista al card seleccionado
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;

        setTransform(prev => ({
            scale: 1, //1.8 bien,, Más zoom para el detalle
            x: -card.x + viewportWidth / 2 - 110,
            y: -card.y + viewportHeight / 2 - 140
        }));
    };

    return (
        <FocusZoomCanvas focusOn={initialFocusCard}>
            <BackgroundMusic
                src="/music/musica3.mp3"
                volume={0.3}
            />
            <div className="absolute inset-0">
                {cards.map(card => (
                    <ContentCard
                        key={card.id}
                        id={card.id}
                        x={card.x}
                        y={card.y}
                        title={card.title}
                        content={card.content}
                        icon={card.icon}
                        color={card.color}
                        image={card.image}

                    />
                ))}
            </div>


            {/* Detalle del card seleccionado (modal) */}
            {selectedCard && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">

                        {/* Imagen */}
                        {(
                            <img
                                src={selectedCard.image}
                                alt={selectedCard.title}
                                className="w-full h-48 object-cover rounded-lg mb-4"
                            />
                        )}

                        {/* Icono y título */}
                        <div className="flex items-center mb-4">
                            <div className="text-xl mr-3">{selectedCard.icon}</div>
                            <h2 className="text-xl font-bold">{selectedCard.title}</h2>
                        </div>

                        {/* Contenido */}
                        <div className="whitespace-pre-line mb-4">{selectedCard.content}</div>
                    </div>
                </div>
            )}

        </FocusZoomCanvas>
    );
}