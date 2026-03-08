// Netlify Function: Search Amazon products
// This function uses AWS SDK to search Amazon products via Product Advertising API
// Requires: AMAZON_ACCESS_KEY, AMAZON_SECRET_KEY, AMAZON_PARTNER_TAG env vars

const AWS = require('aws-sdk');

const client = new AWS.ProductAdvertisingAPIClient({
  region: process.env.AWS_REGION || 'us-east-1',
  credentials: new AWS.Credentials({
    accessKeyId: process.env.AMAZON_ACCESS_KEY,
    secretAccessKey: process.env.AMAZON_SECRET_KEY,
  }),
});

exports.handler = async (event) => {
  // CORS headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json',
  };

  // Handle preflight
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers };
  }

  try {
    const { searchTerm } = JSON.parse(event.body);

    if (!searchTerm) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'searchTerm is required' }),
      };
    }

    // Search for products
    const params = {
      Keywords: searchTerm,
      SearchIndex: 'All',
      Resources: [
        'Images.Primary.Large',
        'ItemInfo.Title',
        'Offers.Listings.Price',
        'ItemInfo.ExternalIds',
      ],
    };

    const response = await client.searchItems(params).promise();

    if (!response.SearchResult || !response.SearchResult.Items) {
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ items: [] }),
      };
    }

    const items = response.SearchResult.Items.map((item) => ({
      asin: item.ASIN,
      title: item.ItemInfo?.Title?.DisplayValue || 'Unknown',
      price: item.Offers?.Listings?.[0]?.Price?.Amount || null,
      currency: item.Offers?.Listings?.[0]?.Price?.Currency || 'USD',
      image: item.Images?.Primary?.Large?.URL || null,
      url: `https://amazon.com/dp/${item.ASIN}`,
      availability: item.Offers?.Listings?.[0]?.Availability?.Message || 'Unknown',
    }));

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ items }),
    };
  } catch (error) {
    console.error('Search error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: error.message }),
    };
  }
};
