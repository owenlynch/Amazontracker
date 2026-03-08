import { useState } from 'react'
import './ProductSearch.css'

function ProductSearch({ onProductFound, loading }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [isSearching, setIsSearching] = useState(false)
  const [error, setError] = useState(null)

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!searchTerm.trim()) return

    setIsSearching(true)
    setError(null)
    setSearchResults([])

    try {
      const response = await fetch('/.netlify/functions/search-amazon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ searchTerm: searchTerm.trim() }),
      })

      if (!response.ok) {
        throw new Error('Search failed. Check that API credentials are configured.')
      }

      const data = await response.json()
      setSearchResults(data.items || [])

      if (data.items.length === 0) {
        setError('No products found. Try a different search term.')
      }
    } catch (err) {
      setError(err.message || 'Failed to search products')
      console.error('Search error:', err)
    } finally {
      setIsSearching(false)
    }
  }

  const handleSelectProduct = (product) => {
    onProductFound({
      productName: product.title,
      asin: product.asin,
      currentPrice: product.price,
      productUrl: product.url,
      image: product.image,
    })
    setSearchTerm('')
    setSearchResults([])
  }

  return (
    <div className="product-search">
      <h2>Search Amazon Products</h2>

      <form onSubmit={handleSearch} className="search-form">
        <div className="search-input-group">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for products on Amazon..."
            disabled={isSearching || loading}
          />
          <button type="submit" disabled={isSearching || loading}>
            {isSearching ? 'Searching...' : '🔍 Search'}
          </button>
        </div>
      </form>

      {error && <div className="error-message">{error}</div>}

      {searchResults.length > 0 && (
        <div className="search-results">
          <h3>Search Results ({searchResults.length})</h3>
          <div className="results-list">
            {searchResults.map((product) => (
              <div key={product.asin} className="result-item">
                {product.image && (
                  <img src={product.image} alt={product.title} className="result-image" />
                )}
                <div className="result-info">
                  <h4>{product.title}</h4>
                  <div className="result-details">
                    {product.price && (
                      <span className="result-price">${product.price.toFixed(2)}</span>
                    )}
                    <span className="result-availability">{product.availability}</span>
                  </div>
                </div>
                <button
                  className="btn-select"
                  onClick={() => handleSelectProduct(product)}
                >
                  Add to Track
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductSearch
