# Amazontracker
A web app to **search** Amazon products, **fetch real prices**, and **get email alerts** when prices change.

## Features
- 🔍 **Amazon Product Search** - Search and find products directly from Amazon
- 💰 **Real-Time Prices** - Fetch current prices from Amazon automatically
- 📧 **Email Alerts** - Get notified when prices change by a threshold you set
- 🎯 **Price Targets** - Set target prices and track them
- 📊 **Price History** - View all price changes over time
- 💾 **Local Storage** - All data saved securely in your browser
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- 🚀 **Fast Performance** - Built with React and Vite

## Quick Start

### Prerequisites
- Node.js 16+ (download from [nodejs.org](https://nodejs.org))
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```
The app will run at `http://localhost:5173`

## Usage Workflow

### 1. Configure Alerts (First Time)
- Click **Alert Settings** at the top
- Enter your email address
- Set price change threshold (e.g., 5% for alerts when price changes by 5% or more)
- Click **Save Settings**

### 2. Search for Products
- Use the **Search Amazon Products** section
- Type a product name
- Click **Search**
- Results appear with current prices from Amazon
- Click **Add to Track** on the product you want

### 3. View Tracked Products
- See all products in the **Tracked Products** grid
- View current price, target price, and price history
- Current price is fetched from Amazon API

### 4. Monitor Prices
- Click **Fetch Price** to update the price from Amazon
- Manually update prices with **Update Price** if needed
- When price changes by your threshold, **an email alert is sent automatically**

### 5. Set Target Prices
- When adding a product, optionally set a **Target Price**
- When the actual price drops to or below your target, you'll be notified

## Setup Instructions

### For Development
```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build
```

### For Deployment
**See [API_SETUP.md](API_SETUP.md)** for API credentials setup
**See [DEPLOY.md](DEPLOY.md)** for Netlify deployment instructions

Key steps:
1. Get Amazon Product Advertising API credentials
2. Set up SendGrid for email alerts
3. Add credentials to Netlify environment variables
4. Deploy!

## API Requirements

To use all features, you'll need:

### 1. Amazon Product Advertising API
- Free with Amazon Associates account
- Allows searching products and fetching prices
- Sign up at [affiliate-program.amazon.com](https://affiliate-program.amazon.com)

### 2. SendGrid Email Service
- Free tier: 100 emails/day
- Sign up at [sendgrid.com](https://sendgrid.com)
- Used to send price change alerts

See [API_SETUP.md](API_SETUP.md) for detailed instructions.

## Features Explained

### Search Amazon Products
Search for any product on Amazon. Results show:
- Product title
- Current price
- Availability status
- Product image
- Direct link to Amazon

### Real-Time Price Updates
Click **Fetch Price** to get the current price from Amazon API. Prices update automatically without manual entry.

### Email Alerts
When a product's price changes by more than your threshold:
- An email alert is sent instantly
- Shows price before and after
- Includes direct link to product
- Works 24/7

### Price History
Every price update is logged with:
- Price amount
- Date and time of update
- Percentage change from initial price
- Visual indication (📈 up, 📉 down)

### Target Prices
Set your dream price for a product:
- Get highlighted notification when price reaches target
- Track multiple products simultaneously

## How Data is Stored

### Client-Side (Browser)
- Product list and prices: localStorage
- Alert settings: localStorage
- Price history: localStorage
- Works offline (once products are added)

### Server-Side (Netlify Functions)
- Amazon API calls (search, fetch prices)
- SendGrid email sending
- No persistent data stored on server

This means:
- ✅ Your data is private and in your browser
- ✅ No account needed
- ✅ Works offline (for viewing)
- ⚠️ Data is local to one browser (not synced across devices)

## Deploying to Netlify

### Quick Steps
1. Follow [API_SETUP.md](API_SETUP.md) to get API credentials
2. Push to GitHub
3. Follow [DEPLOY.md](DEPLOY.md) to deploy to Netlify
4. Add environment variables in Netlify dashboard
5. Done!

### Method 1: Git-Based (Recommended)
Auto-deploys when you push to GitHub. See [DEPLOY.md](DEPLOY.md).

### Method 2: Drag & Drop
Build locally and drag `dist` folder to Netlify. See [DEPLOY.md](DEPLOY.md).

### Method 3: Netlify CLI
Use command-line to deploy. See [DEPLOY.md](DEPLOY.md).
