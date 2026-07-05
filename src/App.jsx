import './App.css';
import ProductList from './components/ProductList.jsx';

function App() {
  return (
    <main className="app">
      <header className="app__header">
        <h1>Asignación 4 — Colección Arco</h1>
        <p>React + Vite / fetch local / loading / error / cards personalizadas</p>
      </header>
      <ProductList />
    </main>
  );
}

export default App;
