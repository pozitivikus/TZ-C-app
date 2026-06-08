export default function OrderDetail({ order, onBack, onDelete }) {
  function handleDelete() {
    if (confirm('Удалить этот заказ?')) onDelete(order.id);
  }

  return (
    <div className="card">
      <div className="detail-header">
        <button className="back" onClick={onBack}>← Назад к списку</button>
        <button className="btn-delete" onClick={handleDelete}>Удалить заказ</button>
      </div>
      <h2>Заказ {order.orderNumber}</h2>
      <dl>
        <dt>Номер заказа</dt>
        <dd>{order.orderNumber}</dd>
        <dt>Город отправителя</dt>
        <dd>{order.senderCity}</dd>
        <dt>Адрес отправителя</dt>
        <dd>{order.senderAddress}</dd>
        <dt>Город получателя</dt>
        <dd>{order.recipientCity}</dd>
        <dt>Адрес получателя</dt>
        <dd>{order.recipientAddress}</dd>
        <dt>Вес груза</dt>
        <dd>{order.weight} кг</dd>
        <dt>Дата забора</dt>
        <dd>{order.pickupDate}</dd>
      </dl>
    </div>
  );
}
