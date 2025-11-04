import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css';

function Ordenacion({ ordenActual, cambiarOrden }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <span className="text-gray-600 text-sm">Ordenar por fecha:</span>
      <button
        onClick={() => cambiarOrden('asc')}
        className={`px-3 py-1 rounded text-sm transition-colors ${
          ordenActual === 'asc'
            ? 'bg-purple-500 text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        }`}
      >
        ↑ Ascendente
      </button>
      <button
        onClick={() => cambiarOrden('desc')}
        className={`px-3 py-1 rounded text-sm transition-colors ${
          ordenActual === 'desc'
            ? 'bg-purple-500 text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        }`}
      >
        ↓ Descendente
      </button>
    </div>
  );
}

export default Ordenacion;