import { useEffect, useState } from 'react';
import { getOrders, deleteOrder } from './api';
import OrderForm from './components/OrderForm';
import OrderList from './components/OrderList';
import OrderDetail from './components/OrderDetail';
import './App.css';

export default function App() {
  const [orders, setOrders] = useState([]);
  const [selected, setSelected] = useState(null);
  const [view, setView] = useState('list');

  useEffect(() => {
    getOrders().then(setOrders).catch(() => {});
  }, []);

  function handleCreated(order) {
    setOrders(prev => [order, ...prev]);
  }

  function handleSelect(order) {
    setSelected(order);
    setView('detail');
  }

  function handleBack() {
    setSelected(null);
    setView('list');
  }

  async function handleDelete(id) {
    await deleteOrder(id);
    setOrders(prev => prev.filter(o => o.id !== id));
    if (selected?.id === id) {
      setSelected(null);
      setView('list');
    }
  }

  return (
    <div className="app">
      <header>
        <h1>Приём заказов на доставку</h1>
      </header>
      <main>
        {view === 'detail' && selected ? (
          <OrderDetail order={selected} onBack={handleBack} onDelete={handleDelete} />
        ) : (
          <>
            <OrderForm onCreated={handleCreated} />
            <OrderList orders={orders} onSelect={handleSelect} onDelete={handleDelete} />
          </>
        )}
      </main>
    </div>
  );
}
