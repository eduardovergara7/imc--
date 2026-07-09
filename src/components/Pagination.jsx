export default function Pagination({ totalPages, currentPage, onPageChange }) {
  if (totalPages <= 1) return null;

  const paginas = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="Paginación de registros">
      <ul className="pagination justify-content-center">
        <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
          <button className="page-link" onClick={() => onPageChange(currentPage - 1)}>
            Anterior
          </button>
        </li>

        {paginas.map((pagina) => (
          <li key={pagina} className={`page-item ${currentPage === pagina ? "active" : ""}`}>
            <button className="page-link" onClick={() => onPageChange(pagina)}>
              {pagina}
            </button>
          </li>
        ))}

        <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
          <button className="page-link" onClick={() => onPageChange(currentPage + 1)}>
            Siguiente
          </button>
        </li>
      </ul>
    </nav>
  );
}
