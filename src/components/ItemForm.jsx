import { useState } from 'react'
import './ItemForm.css'

function ItemForm({ onAddItem }) {
  const [formData, setFormData] = useState({
    productName: '',
    asin: '',
    currentPrice: '',
    targetPrice: '',
    productUrl: ''
  })

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.productName.trim()) {
      newErrors.productName = 'Product name is required'
    }

    if (!formData.currentPrice) {
      newErrors.currentPrice = 'Current price is required'
    } else if (isNaN(parseFloat(formData.currentPrice)) || parseFloat(formData.currentPrice) < 0) {
      newErrors.currentPrice = 'Please enter a valid price'
    }

    if (formData.targetPrice && (isNaN(parseFloat(formData.targetPrice)) || parseFloat(formData.targetPrice) < 0)) {
      newErrors.targetPrice = 'Please enter a valid target price'
    }

    if (formData.productUrl && !isValidUrl(formData.productUrl)) {
      newErrors.productUrl = 'Please enter a valid URL'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const isValidUrl = (string) => {
    try {
      new URL(string)
      return true
    } catch (_) {
      return false
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    onAddItem({
      productName: formData.productName.trim(),
      asin: formData.asin.trim(),
      currentPrice: parseFloat(formData.currentPrice),
      targetPrice: formData.targetPrice ? parseFloat(formData.targetPrice) : null,
      productUrl: formData.productUrl.trim()
    })

    // Reset form
    setFormData({
      productName: '',
      asin: '',
      currentPrice: '',
      targetPrice: '',
      productUrl: ''
    })
  }

  return (
    <form className="form-section" onSubmit={handleSubmit}>
      <h2>Add Product to Track</h2>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="productName">Product Name *</label>
          <input
            type="text"
            id="productName"
            name="productName"
            value={formData.productName}
            onChange={handleChange}
            placeholder="e.g., Sony WH-1000XM5 Headphones"
          />
          {errors.productName && <p className="error-text">{errors.productName}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="asin">ASIN (Optional)</label>
          <input
            type="text"
            id="asin"
            name="asin"
            value={formData.asin}
            onChange={handleChange}
            placeholder="e.g., B0B2XMXNCK"
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="currentPrice">Current Price *</label>
          <input
            type="number"
            id="currentPrice"
            name="currentPrice"
            value={formData.currentPrice}
            onChange={handleChange}
            placeholder="e.g., 349.99"
            step="0.01"
            min="0"
          />
          {errors.currentPrice && <p className="error-text">{errors.currentPrice}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="targetPrice">Target Price (Optional)</label>
          <input
            type="number"
            id="targetPrice"
            name="targetPrice"
            value={formData.targetPrice}
            onChange={handleChange}
            placeholder="e.g., 299.99"
            step="0.01"
            min="0"
          />
          {errors.targetPrice && <p className="error-text">{errors.targetPrice}</p>}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="productUrl">Product URL (Optional)</label>
        <input
          type="url"
          id="productUrl"
          name="productUrl"
          value={formData.productUrl}
          onChange={handleChange}
          placeholder="https://amazon.com/dp/..."
        />
        {errors.productUrl && <p className="error-text">{errors.productUrl}</p>}
      </div>

      <button type="submit">+ Add Product</button>
    </form>
  )
}

export default ItemForm
