export default function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="mb-3">
      <label htmlFor="busqueda" className="form-label">Buscar por nombre o raza</label>
      <input
        type="text"
        id="busqueda"
        className="form-control"
        placeholder="Ej: Firulais o Labrador..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  );
}
