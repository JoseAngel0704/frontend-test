import React from "react";

export default function ProductCard({ product, onEdit, onDelete }) {
  return (
    <article className="card">
      <div className="card-body">
        <h3 className="card-title">{product.name}</h3>
        <p className="card-price">${product.price}</p>
        <div className="card-actions">
          <button className="btn btn-edit" onClick={onEdit}>Editar</button>
          <button className="btn btn-delete" onClick={onDelete}>Eliminar</button>
        </div>
      </div>
    </article>
  );
}
