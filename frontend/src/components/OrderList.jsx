export default function OrderList({ orders, onSelect, onDelete }) {
  if (orders.length === 0) {
    return <div className="card"><p className="empty">Заказов пока нет.</p></div>;
  }

  function handleDelete(e, id) {
    e.stopPropagation();
    if (confirm('Удалить заказ?')) onDelete(id);
  }

  return (
    <div className="card">
      <h2>Список заказов</h2>
      <table>
        <thead>
          <tr>
            <th>Номер</th>
            <th>Откуда</th>
            <th>Куда</th>
            <th>Вес, кг</th>
            <th>Дата забора</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id} onClick={() => onSelect(o)} className="clickable">
              <td>{o.orderNumber}</td>
              <td>{o.senderCity}</td>
              <td>{o.recipientCity}</td>
              <td>{o.weight}</td>
              <td>{o.pickupDate}</td>
              <td>
                <button className="btn-delete" onClick={e => handleDelete(e, o.id)}>
                  Удалить
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
