import React, { useEffect, useState } from "react";

export default function ProductForm({ onAdd, editing, onUpdate, cancelEdit }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    if (editing) {
      setName(editing.name ?? "");
      setPrice(editing.price?.toString() ?? "");
    } else {
      setName("");
      setPrice("");
    }
  }, [editing]);

  const handleSubmit = e => {
    e.preventDefault();
    if (!name || !price) return alert("Completa nombre y precio.");
    const product = { name, price: parseFloat(price) };
    if (editing) onUpdate(editing.id, product);
    else onAdd(product);
    setName("");
    setPrice("");
  };

  return (
    <div className="form-card">
      <h2>{editing ? "Editar producto" : "Agregar producto"}</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>
          Nombre
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Ej: Monitor Samsung" />
        </label>
        <label>
          Precio
          <input value={price} onChange={e => setPrice(e.target.value)} type="number" step="0.01" placeholder="Ej: 4200" />
        </label>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">{editing ? "Guardar" : "Agregar"}</button>
          {editing ? (
            <button type="button" className="btn btn-ghost" onClick={cancelEdit}>Cancelar</button>
          ) : null}
        </div>
      </form>
    </div>
  );
}
