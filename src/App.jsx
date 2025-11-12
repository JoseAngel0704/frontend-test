import React, { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";
import ProductForm from "./components/ProductForm";

/*
  Usa la variable VITE_API_URL. Localmente la defines en .env:
  VITE_API_URL=https://backendtest-j82u.onrender.com
  En Vercel la configuras con el mismo nombre.
*/
const API = import.meta.env.VITE_API_URL || "https://backendtest-j82u.onrender.com";

export default function App() {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null); // producto a editar

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      const res = await fetch(`${API}/api/products`);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  }

  async function addProduct(product) {
    try {
      const res = await fetch(`${API}/api/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      });
      const newP = await res.json();
      setProducts(prev => [...prev, newP]);
    } catch (err) {
      console.error("Error adding product:", err);
    }
  }

  async function updateProduct(id, product) {
    try {
      const res = await fetch(`${API}/api/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      });
      const updated = await res.json();
      setProducts(prev => prev.map(p => (p.id === id ? updated : p)));
      setEditing(null);
    } catch (err) {
      console.error("Error updating product:", err);
    }
  }

  async function deleteProduct(id) {
    const confirm = window.confirm("¿Eliminar producto? Esta acción no se puede deshacer.");
    if (!confirm) return;
    try {
      await fetch(`${API}/api/products/${id}`, { method: "DELETE" });
      setProducts(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      console.error("Error deleting product:", err);
    }
  }

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-inner">
          <h1>Turing Test — Catálogo</h1>
          <p className="subtitle">Mini proyecto de prueba — CRUD con React y C# ASP.NET</p>
        </div>
      </header>

      <main className="container">
        <section className="left">
          <ProductForm
            onAdd={addProduct}
            onUpdate={updateProduct}
            editing={editing}
            cancelEdit={() => setEditing(null)}
          />
        </section>

        <section className="right">
          <div className="cards">
            {products.length === 0 ? (
              <p className="empty">No hay productos — intenta recargar o agrega uno.</p>
            ) : (
              products.map(p => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onEdit={() => setEditing(p)}
                  onDelete={() => deleteProduct(p.id)}
                />
              ))
            )}
          </div>
        </section>
      </main>

      <footer className="footer">
        <small>Proyecto de prueba • Turing-IA (simulación) • {new Date().getFullYear()}</small>
      </footer>
    </div>
  );
}
