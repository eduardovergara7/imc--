import { useState, useEffect, useMemo } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import DogForm from "./components/DogForm";
import DogList from "./components/DogList";
import SearchBar from "./components/SearchBar";
import Pagination from "./components/Pagination";
import { REGISTROS_POR_PAGINA } from "./constants";

function generarId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function App() {
  const [dogs, setDogs] = useLocalStorage("dogs", []);
  const [editingDog, setEditingDog] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Agrega un nuevo perro o guarda los cambios de uno existente
  const handleSave = (dogData) => {
    if (editingDog) {
      setDogs((prev) =>
        prev.map((dog) => (dog.id === editingDog.id ? { ...dog, ...dogData } : dog))
      );
      setEditingDog(null);
    } else {
      setDogs((prev) => [...prev, { id: generarId(), ...dogData }]);
    }
  };

  const handleEdit = (dog) => {
    setEditingDog(dog);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => setEditingDog(null);

  const handleDelete = (id) => {
    setDogs((prev) => prev.filter((dog) => dog.id !== id));
  };

  // Filtrado por nombre o raza
  const filteredDogs = useMemo(() => {
    const termino = searchTerm.trim().toLowerCase();
    if (!termino) return dogs;
    return dogs.filter(
      (dog) =>
        dog.nombre.toLowerCase().includes(termino) ||
        dog.raza.toLowerCase().includes(termino)
    );
  }, [dogs, searchTerm]);

  // Vuelve a la página 1 cada vez que cambia la búsqueda
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filteredDogs.length / REGISTROS_POR_PAGINA));

  const paginatedDogs = useMemo(() => {
    const inicio = (currentPage - 1) * REGISTROS_POR_PAGINA;
    return filteredDogs.slice(inicio, inicio + REGISTROS_POR_PAGINA);
  }, [filteredDogs, currentPage]);

  return (
    <div className="min-vh-100 bg-light">
      <nav className="navbar navbar-dark bg-primary mb-4 shadow-sm">
        <div className="container">
          <span className="navbar-brand mb-0 h1">
            🐕 Gestión de Adopción de Perros
          </span>
        </div>
      </nav>

      <div className="container pb-5">
        <DogForm
          onSave={handleSave}
          editingDog={editingDog}
          onCancelEdit={handleCancelEdit}
        />

        <div className="card shadow-sm">
          <div className="card-header bg-secondary text-white d-flex justify-content-between align-items-center">
            <h5 className="mb-0">Perros registrados</h5>
            <span className="badge bg-light text-dark">{filteredDogs.length} en total</span>
          </div>
          <div className="card-body">
            <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
            <DogList dogs={paginatedDogs} onEdit={handleEdit} onDelete={handleDelete} />
            <Pagination
              totalPages={totalPages}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
