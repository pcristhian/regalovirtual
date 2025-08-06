export default function ContentCard({ id, x, y, title, content, icon, color, image, onSelect }) {
    return (
        <div
            className={`absolute rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-xl active:scale-95 border-2 ${color}`}
            style={{
                left: `${x}px`,
                top: `${y}px`,
                width: '220px',
                height: '280px',
                touchAction: 'none',
                userSelect: 'none'
            }}

        >
            <div className="w-full h-full flex flex-col items-center ">
                {/* Imagen */}
                {image && (
                    <img
                        src={image}
                        alt={title}
                        className="w-40 h-auto max-h-26 object-fill rounded-md mb-2"
                    />
                )}

                {/* Icono y título */}
                <div className="flex items-center mb-2">
                    <div className="text-sm mr-2">{icon}</div>
                    <h3 className="items-start text-sm font-bold text-gray-800">{title}</h3>
                </div>

                {/* Contenido */}
                <div className="flex-1 overflow-y-auto text-sm text-gray-700 whitespace-pre-line">
                    {content}
                </div>
            </div>
        </div>
    );
}
