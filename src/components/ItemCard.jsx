import { useState } from 'react'
import './ItemCard.css'

function ItemCard({ item, onUpdatePrice, onFetchPrice, onDeleteItem, isLoadingPrice }) {
  const [showUpdateForm, setShowUpdateForm] = useState(false)
  const [newPrice, setNewPrice] = useState(item.currentPrice)

  const handlePriceUpdate = () => {
    if (newPrice !== '' && !isNaN(parseFloat(newPrice))) {
      onUpdatePrice(item.id, parseFloat(newPrice))
      setShowUpdateForm(false)
    }
  }

  const handleFetchCurrentPrice = () => {
    onFetchPrice(item.id)
  }

  const priceDifference = item.currentPrice - (item.priceHistory[0]?.price || item.currentPrice)
  const pricePercentChange = item.priceHistory[0] ? ((priceDifference / item.priceHistory[0].price) * 100).toFixed(2) : 0
  const targetMet = item.targetPrice && item.currentPrice <= item.targetPrice

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price)
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  return (
    <div className={`item-card ${targetMet ? 'target-met' : ''}`}>
      <div className="item-header">
        <h3 className="item-title">{item.productName}</h3>
        {item.asin && <p className="item-asin">ASIN: {item.asin}</p>}
        {item.productUrl && (
          <a href={item.productUrl} target="_blank" rel="noopener noreferrer" className="item-url">
            View on Amazon →
          </a>
        )}
      </div>

      <div className="item-body">
        <div className="price-info">
          <div>
            <p className="price-label">Current Price</p>
            <p className="current-price">{formatPrice(item.currentPrice)}</p>
          </div>
          {item.targetPrice && (
            <div>
              <p className="price-label">Target</p>
              <p className="target-price">{formatPrice(item.targetPrice)}</p>
            </div>
          )}
        </div>

        {item.priceHistory.length > 1 && (
          <div className={`price-change ${priceDifference > 0 ? 'positive' : 'negative'}`}>
            <span>
              {priceDifference > 0 ? '📈' : '📉'}
              {' '}
              {Math.abs(priceDifference).toFixed(2)}
              ({pricePercentChange}%)
            </span>
            <span> since {formatDate(item.dateAdded)}</span>
          </div>
        )}

        {targetMet && (
          <div className="target-alert">
            ✅ Target price reached!
          </div>
        )}

        <div className="price-history">
          <p className="history-label">Recent History:</p>
          <div className="history-list">
            {item.priceHistory.slice(-3).reverse().map((entry, idx) => (
              <div key={idx} className="history-item">
                <span>{formatPrice(entry.price)}</span>
                <span className="history-date">{formatDate(entry.date)}</span>
              </div>
            ))}
          </div>
        </div>

        {showUpdateForm ? (
          <div className="update-form">
            <input
              type="number"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
              placeholder="New price"
              step="0.01"
              min="0"
            />
            <div className="update-actions">
              <button className="btn-update" onClick={handlePriceUpdate}>Save</button>
              <button className="btn-cancel" onClick={() => setShowUpdateForm(false)}>Cancel</button>
            </div>
          </div>
        ) : (
          <div className="item-footer">
            <button 
              className="btn-fetch-price" 
              onClick={handleFetchCurrentPrice}
              disabled={isLoadingPrice || !item.asin}
              title={!item.asin ? 'ASIN required to fetch price' : 'Fetch current price from Amazon'}
            >
              {isLoadingPrice ? '⏳ Fetching...' : '🔄 Fetch Price'}
            </button>
            <button className="btn-update-price" onClick={() => setShowUpdateForm(true)}>
              💱 Update Price
            </button>
            <button className="btn-delete" onClick={() => onDeleteItem(item.id)}>
              🗑️ Delete
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default ItemCard
