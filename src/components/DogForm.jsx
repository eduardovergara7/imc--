import { useState, useEffect } from "react";
import { ESTADOS_SALUD, ESTADOS_ADOPCION, FORM_INICIAL } from "../constants";

export default function DogForm({ onSave, editingDog, onCancelEdit }) {
  const [form, setForm] = useState(FORM_INICIAL);
  const [errors, setErrors] = useState({});

  // Cuando se selecciona un perro para editar, se precargan sus datos
  useEffect(() => {
    if (editingDog) {
      setForm({
        nombre: editingDog.nombre,
        raza: editingDog.raza,
        edad: editingDog.edad,
        peso: editingDog.peso,
        estadoSalud: editingDog.estadoSalud,
        estadoAdopcion: editingDog.estadoAdopcion,
      });
      setErrors({});
    }
  }, [editingDog]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validar = () => {
    const nuevosErrores = {};

    if (!form.nombre.trim()) nuevosErrores.nombre = "El nombre es obligatorio.";
    if (!form.raza.trim()) nuevosErrores.raza = "La raza es obligatoria.";

    if (form.edad === "" || form.edad === null) {
      nuevosErrores.edad = "La edad es obligatoria.";
    } else if (Number(form.edad) <= 0) {
      nuevosErrores.edad = "La edad debe ser mayor que 0.";
    }

    if (form.peso === "" || form.peso === null) {
      nuevosErrores.peso = "El peso es obligatorio.";
    } else if (Number(form.peso) <= 0) {
      nuevosErrores.peso = "El peso debe ser mayor que 0.";
    }

    if (!form.estadoSalud) nuevosErrores.estadoSalud = "El estado de salud es obligatorio.";
    if (!form.estadoAdopcion) nuevosErrores.estadoAdopcion = "El estado de adopción es obligatorio.";

    setErrors(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validar()) return;

    onSave({
      ...form,
      edad: Number(form.edad),
      peso: Number(form.peso),
    });

    setForm(FORM_INICIAL);
    setErrors({});
  };

  const handleCancelar = () => {
    setForm(FORM_INICIAL);
    setErrors({});
    onCancelEdit();
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">
          {editingDog ? "Editar perro" : "Registrar nuevo perro"}
        </h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-3">
            <div className="col-md-6">
              <label htmlFor="nombre" className="form-label">Nombre del perro</label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                className={`form-control ${errors.nombre ? "is-invalid" : ""}`}
                value={form.nombre}
                onChange={handleChange}
              />
              {errors.nombre && <div className="invalid-feedback">{errors.nombre}</div>}
            </div>

            <div className="col-md-6">
              <label htmlFor="raza" className="form-label">Raza</label>
              <input
                type="text"
                id="raza"
                name="raza"
                className={`form-control ${errors.raza ? "is-invalid" : ""}`}
                value={form.raza}
                onChange={handleChange}
              />
              {errors.raza && <div className="invalid-feedback">{errors.raza}</div>}
            </div>

            <div className="col-md-3">
              <label htmlFor="edad" className="form-label">Edad (años)</label>
              <input
                type="number"
                id="edad"
                name="edad"
                className={`form-control ${errors.edad ? "is-invalid" : ""}`}
                value={form.edad}
                onChange={handleChange}
                min="0"
                step="1"
              />
              {errors.edad && <div className="invalid-feedback">{errors.edad}</div>}
            </div>

            <div className="col-md-3">
              <label htmlFor="peso" className="form-label">Peso (kg)</label>
              <input
                type="number"
                id="peso"
                name="peso"
                className={`form-control ${errors.peso ? "is-invalid" : ""}`}
                value={form.peso}
                onChange={handleChange}
                min="0"
                step="0.1"
              />
              {errors.peso && <div className="invalid-feedback">{errors.peso}</div>}
            </div>

            <div className="col-md-3">
              <label htmlFor="estadoSalud" className="form-label">Estado de salud</label>
              <select
                id="estadoSalud"
                name="estadoSalud"
                className={`form-select ${errors.estadoSalud ? "is-invalid" : ""}`}
                value={form.estadoSalud}
                onChange={handleChange}
              >
                <option value="">Seleccione...</option>
                {ESTADOS_SALUD.map((estado) => (
                  <option key={estado} value={estado}>{estado}</option>
                ))}
              </select>
              {errors.estadoSalud && <div className="invalid-feedback">{errors.estadoSalud}</div>}
            </div>

            <div className="col-md-3">
              <label htmlFor="estadoAdopcion" className="form-label">Estado de adopción</label>
              <select
                id="estadoAdopcion"
                name="estadoAdopcion"
                className={`form-select ${errors.estadoAdopcion ? "is-invalid" : ""}`}
                value={form.estadoAdopcion}
                onChange={handleChange}
              >
                <option value="">Seleccione...</option>
                {ESTADOS_ADOPCION.map((estado) => (
                  <option key={estado} value={estado}>{estado}</option>
                ))}
              </select>
              {errors.estadoAdopcion && <div className="invalid-feedback">{errors.estadoAdopcion}</div>}
            </div>
          </div>

          {form.estadoSalud === "En tratamiento" && (
            <div className="alert alert-warning d-flex align-items-center mt-3 mb-0" role="alert">
              <span className="me-2">⚠️</span>
              <div>Este animal requiere cuidados especiales.</div>
            </div>
          )}

          <div className="mt-4 d-flex gap-2">
            <button type="submit" className="btn btn-primary">
              {editingDog ? "Guardar cambios" : "Agregar perro"}
            </button>
            {editingDog && (
              <button type="button" className="btn btn-outline-secondary" onClick={handleCancelar}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
