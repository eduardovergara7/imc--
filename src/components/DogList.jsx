const BADGE_SALUD = {
  Sano: "bg-success",
  "En tratamiento": "bg-warning text-dark",
  Vacunado: "bg-info text-dark",
};

const BADGE_ADOPCION = {
  Disponible: "bg-success",
  Reservado: "bg-warning text-dark",
  Adoptado: "bg-secondary",
};

export default function DogList({ dogs, onEdit, onDelete }) {
  if (dogs.length === 0) {
    return (
      <div className="alert alert-info text-center" role="alert">
        No se encontraron perros registrados.
      </div>
    );
  }

  const handleDelete = (dog) => {
    const confirmado = window.confirm(
      `¿Está seguro de eliminar el registro de "${dog.nombre}"?`
    );
    if (confirmado) onDelete(dog.id);
  };

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle">
        <thead className="table-dark">
          <tr>
            <th>Nombre</th>
            <th>Raza</th>
            <th>Edad</th>
            <th>Peso (kg)</th>
            <th>Estado de salud</th>
            <th>Estado de adopción</th>
            <th className="text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {dogs.map((dog) => (
            <tr key={dog.id}>
              <td>{dog.nombre}</td>
              <td>{dog.raza}</td>
              <td>{dog.edad}</td>
              <td>{dog.peso}</td>
              <td>
                <span className={`badge ${BADGE_SALUD[dog.estadoSalud] || "bg-secondary"}`}>
                  {dog.estadoSalud}
                </span>
                {dog.estadoSalud === "En tratamiento" && (
                  <div className="text-warning small mt-1">
                    ⚠️ Requiere cuidados especiales
                  </div>
                )}
              </td>
              <td>
                <span className={`badge ${BADGE_ADOPCION[dog.estadoAdopcion] || "bg-secondary"}`}>
                  {dog.estadoAdopcion}
                </span>
              </td>
              <td className="text-center">
                <div className="btn-group btn-group-sm">
                  <button
                    className="btn btn-outline-primary"
                    onClick={() => onEdit(dog)}
                  >
                    Editar
                  </button>
                  <button
                    className="btn btn-outline-danger"
                    onClick={() => handleDelete(dog)}
                  >
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
