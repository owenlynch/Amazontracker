import { useState, useEffect } from 'react'
import './App.css'
import ProductSearch from './components/ProductSearch'
import AlertSettings from './components/AlertSettings'
import ItemForm from './components/ItemForm'
import ItemList from './components/ItemList'

function App() {
  const [items, setItems] = useState([])
  const [message, setMessage] = useState(null)
  const [alertSettings, setAlertSettings] = useState(null)
  const [isLoadingPrice, setIsLoadingPrice] = useState(false)

  // Load items and settings from localStorage on mount
  useEffect(() => {
    const savedItems = localStorage.getItem('trackedItems')
    if (savedItems) {
      try {
        setItems(JSON.parse(savedItems))
      } catch (e) {
        console.error('Failed to load items from localStorage', e)
      }
    }

    const email = localStorage.getItem('alertEmail')
    const threshold = localStorage.getItem('alertThreshold')
    if (email) {
      setAlertSettings({ email, alertThreshold: parseFloat(threshold || '5') })
    }
  }, [])

  // Save items to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('trackedItems', JSON.stringify(items))
  }, [items])

  const handleProductFound = (product) => {
    // Pre-populate the form with search results
    // This will be handled by passing data to ItemForm
    setMessage({ type: 'success', text: 'Product found! Fill in the details below.' })
    setTimeout(() => setMessage(null), 3000)
  }

  const handleAddItem = (newItem) => {
    const item = {
      id: Date.now(),
      ...newItem,
      dateAdded: new Date().toISOString(),
      priceHistory: [
        {
          price: parseFloat(newItem.currentPrice),
          date: new Date().toISOString()
        }
      ],
      lastChecked: new Date().toISOString(),
      userEmail: alertSettings?.email || null,
      alertThreshold: alertSettings?.alertThreshold || 5,
    }
    setItems([...items, item])
    setMessage({ type: 'success', text: 'Item added successfully!' })
    setTimeout(() => setMessage(null), 3000)
  }

  const handleUpdatePrice = async (itemId, newPrice) => {
    const item = items.find(i => i.id === itemId)
    if (!item) return

    const oldPrice = item.currentPrice
    const priceChange = newPrice - oldPrice
    const percentChange = (priceChange / oldPrice) * 100

    // Update local state
    setItems(items.map(i => {
      if (i.id === itemId) {
        return {
          ...i,
          currentPrice: newPrice,
          priceHistory: [
            ...i.priceHistory,
            {
              price: newPrice,
              date: new Date().toISOString()
            }
          ],
          lastChecked: new Date().toISOString(),
        }
      }
      return i
    }))

    // Send email alert if threshold is met
    if (alertSettings?.email && Math.abs(percentChange) >= alertSettings.alertThreshold) {
      try {
        await fetch('/.netlify/functions/send-alert', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: alertSettings.email,
            productName: item.productName,
            previousPrice: oldPrice,
            currentPrice: newPrice,
            asin: item.asin,
            priceChange: priceChange,
          }),
        })
        setMessage({ type: 'success', text: `Price updated! Alert sent to ${alertSettings.email}` })
      } catch (err) {
        console.error('Failed to send alert:', err)
        setMessage({ type: 'success', text: 'Price updated!' })
      }
    } else {
      setMessage({ type: 'success', text: 'Price updated!' })
    }

    setTimeout(() => setMessage(null), 4000)
  }

  const handleFetchPrice = async (itemId) => {
    const item = items.find(i => i.id === itemId)
    if (!item || !item.asin) {
      setMessage({ type: 'error', text: 'ASIN not found. Update the product details.' })
      setTimeout(() => setMessage(null), 3000)
      return
    }

    setIsLoadingPrice(true)
    try {
      const response = await fetch('/.netlify/functions/get-price', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ asin: item.asin }),
      })

      if (!response.ok) {
        throw new Error('Failed to fetch current price')
      }

      const data = await response.json()
      if (data.price) {
        await handleUpdatePrice(itemId, data.price)
      } else {
        setMessage({ type: 'error', text: 'Price not available from Amazon' })
        setTimeout(() => setMessage(null), 3000)
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to fetch price. Check API configuration.' })
      console.error('Price fetch error:', err)
      setTimeout(() => setMessage(null), 3000)
    } finally {
      setIsLoadingPrice(false)
    }
  }

  const handleDeleteItem = (itemId) => {
    setItems(items.filter(item => item.id !== itemId))
    setMessage({ type: 'success', text: 'Item removed.' })
    setTimeout(() => setMessage(null), 3000)
  }

  const handleSaveAlertSettings = (settings) => {
    setAlertSettings(settings)
    // Update all items with new settings
    setItems(items.map(item => ({
      ...item,
      userEmail: settings.email,
      alertThreshold: settings.alertThreshold,
    })))
  }


  return (
    <div className="app">
      <header>
        <h1>📦 Amazon Price Tracker</h1>
        <p className="tagline">Monitor and track Amazon product prices in real-time</p>
      </header>

      <div className="container">
        {message && (
          <div className={`${message.type}-message`}>
            {message.text}
          </div>
        )}

        <AlertSettings onSave={handleSaveAlertSettings} />

        <ProductSearch onProductFound={handleProductFound} loading={isLoadingPrice} />

        <ItemForm onAddItem={handleAddItem} />

        <ItemList 
          items={items}
          onUpdatePrice={handleUpdatePrice}
          onFetchPrice={handleFetchPrice}
          onDeleteItem={handleDeleteItem}
          isLoadingPrice={isLoadingPrice}
        />
      </div>
    </div>
  )
}

export default App
