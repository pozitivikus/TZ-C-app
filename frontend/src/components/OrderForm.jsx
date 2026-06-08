import { useState } from 'react';
import { createOrder } from '../api';

const empty = {
  senderCity: '',
  senderAddress: '',
  recipientCity: '',
  recipientAddress: '',
  weight: '',
  pickupDate: '',
};

export default function OrderForm({ onCreated }) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function handle(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function submit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const order = await createOrder({
        ...form,
        weight: parseFloat(form.weight),
      });
      setForm(empty);
      onCreated(order);
    } catch {
      setError('Не удалось создать заказ. Проверьте соединение с сервером.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="card" onSubmit={submit}>
      <h2>Новый заказ</h2>

      <div className="row">
        <label>
          Город отправителя
          <input name="senderCity" value={form.senderCity} onChange={handle} required />
        </label>
        <label>
          Адрес отправителя
          <input name="senderAddress" value={form.senderAddress} onChange={handle} required />
        </label>
      </div>

      <div className="row">
        <label>
          Город получателя
          <input name="recipientCity" value={form.recipientCity} onChange={handle} required />
        </label>
        <label>
          Адрес получателя
          <input name="recipientAddress" value={form.recipientAddress} onChange={handle} required />
        </label>
      </div>

      <div className="row">
        <label>
          Вес груза (кг)
          <input name="weight" type="number" min="0.01" step="0.01" value={form.weight} onChange={handle} required />
        </label>
        <label>
          Дата забора груза
          <input name="pickupDate" type="date" value={form.pickupDate} onChange={handle} required />
        </label>
      </div>

      {error && <p className="error">{error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? 'Сохранение...' : 'Создать заказ'}
      </button>
    </form>
  );
}
