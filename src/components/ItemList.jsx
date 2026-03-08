import ItemCard from './ItemCard'
import './ItemList.css'

function ItemList({ items, onUpdatePrice, onFetchPrice, onDeleteItem, isLoadingPrice }) {
  if (items.length === 0) {
    return (
      <div className="items-section">
        <h2>Tracked Products</h2>
        <div className="empty-state">
          <p>No products tracked yet. Search above or add one manually to get started!</p>
        </div>
      </div>
    )
  }

  return (
    <div className="items-section">
      <h2>Tracked Products ({items.length})</h2>
      <div className="items-grid">
        {items.map(item => (
          <ItemCard
            key={item.id}
            item={item}
            onUpdatePrice={onUpdatePrice}
            onFetchPrice={onFetchPrice}
            onDeleteItem={onDeleteItem}
            isLoadingPrice={isLoadingPrice}
          />
        ))}
      </div>
    </div>
  )
}

export default ItemList
