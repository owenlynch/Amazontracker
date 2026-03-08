// Netlify Function: Get current price for a product
// Requires: AMAZON_ACCESS_KEY, AMAZON_SECRET_KEY env vars

const AWS = require('aws-sdk');

const client = new AWS.ProductAdvertisingAPIClient({
  region: process.env.AWS_REGION || 'us-east-1',
  credentials: new AWS.Credentials({
    accessKeyId: process.env.AMAZON_ACCESS_KEY,
    secretAccessKey: process.env.AMAZON_SECRET_KEY,
  }),
});

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers };
  }

  try {
    const { asin } = JSON.parse(event.body);

    if (!asin) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'ASIN is required' }),
      };
    }

    const params = {
      ItemIds: [asin],
      Resources: [
        'Offers.Listings.Price',
        'ItemInfo.Title',
        'Images.Primary.Large',
      ],
    };

    const response = await client.getItems(params).promise();

    if (!response.ItemsResult || !response.ItemsResult.Items) {
      return {
        statusCode: 404,
        headers,
        body: JSON.stringify({ error: 'Product not found' }),
      };
    }

    const item = response.ItemsResult.Items[0];

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        asin: item.ASIN,
        title: item.ItemInfo?.Title?.DisplayValue,
        price: item.Offers?.Listings?.[0]?.Price?.Amount || null,
        currency: item.Offers?.Listings?.[0]?.Price?.Currency || 'USD',
        fetchedAt: new Date().toISOString(),
      }),
    };
  } catch (error) {
    console.error('Error fetching price:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: error.message }),
    };
  }
};
