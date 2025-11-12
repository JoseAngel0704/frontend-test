import { useEffect, useState } from "react";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    fetch("https://backendtest-j82u.onrender.com/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error al cargar productos:", err));
  }, []);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    const newProduct = { name, price: parseFloat(price) };

    await fetch("https://backendtest-j82u.onrender.com/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProduct),
    });

    setProducts([...products, { ...newProduct, id: products.length + 1 }]);
    setName("");
    setPrice("");
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Lista de productos</h1>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} - ${p.price}
          </li>
        ))}
      </ul>

      <h2>Agregar nuevo producto</h2>
      <form onSubmit={handleAddProduct}>
        <input
          type="text"
          placeholder="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Precio"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <button type="submit">Agregar</button>
      </form>
    </div>
  );
}
