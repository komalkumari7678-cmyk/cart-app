import { useState } from "react";

const products = [
  { id: 1, name: "Shoes", price: 2000 },
  { id: 2, name: "T-Shirt", price: 800 }
];

export default function App() {
  const [cart, setCart] = useState([]);

  const add = (p) =>
    setCart((c) =>
      c.find((i) => i.id === p.id)
        ? c.map((i) =>
            i.id === p.id ? { ...i, qty: i.qty + 1 } : i
          )
        : [...c, { ...p, qty: 1 }]
    );

  const update = (id, qty) =>
    setCart((c) =>
      c.map((i) => (i.id === id ? { ...i, qty } : i))
    );

  const remove = (id) =>
    setCart((c) => c.filter((i) => i.id !== id));

  const total = cart.reduce((t, i) => t + i.price * i.qty, 0);
  const count = cart.reduce((t, i) => t + i.qty, 0);

  return (
    <div>
      <h2>Cart ({count})</h2>

      {products.map((p) => (
        <div key={p.id}>
          {p.name} ₹{p.price}
          <button onClick={() => add(p)}>+</button>
        </div>
      ))}

      <hr />

      {cart.map((i) => (
        <div key={i.id}>
          {i.name}
          <input
            type="number"
            value={i.qty}
            onChange={(e) => update(i.id, +e.target.value)}
          />
          <button onClick={() => remove(i.id)}>x</button>
        </div>
      ))}

      <h3>Total: ₹{total}</h3>
    </div>
  );
}