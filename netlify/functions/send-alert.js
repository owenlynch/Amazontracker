// Netlify Function: Send email alert when price changes
// Requires: SENDGRID_API_KEY env var

const sgMail = require('@sendgrid/mail');

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers };
  }

  if (!process.env.SENDGRID_API_KEY) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'SendGrid API key not configured' }),
    };
  }

  try {
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);

    const { email, productName, previousPrice, currentPrice, asin, priceChange } = JSON.parse(event.body);

    if (!email || !productName || currentPrice === null) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Missing required fields' }),
      };
    }

    const priceDirection = priceChange > 0 ? 'increased' : 'decreased';
    const symbol = priceChange > 0 ? '📈' : '📉';

    const msg = {
      to: email,
      from: process.env.SENDGRID_FROM_EMAIL || 'noreply@amazontracker.com',
      subject: `Price Alert: ${productName} ${symbol}`,
      html: `
        <h2>Price Alert for ${productName}</h2>
        <p>The price has <strong>${priceDirection}</strong>!</p>
        
        <table style="border-collapse: collapse;">
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd;">Previous Price:</td>
            <td style="padding: 10px; border: 1px solid #ddd;"><strong>$${previousPrice.toFixed(2)}</strong></td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd;">Current Price:</td>
            <td style="padding: 10px; border: 1px solid #ddd;"><strong style="color: ${priceChange > 0 ? 'red' : 'green'};">$${currentPrice.toFixed(2)}</strong></td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd;">Change:</td>
            <td style="padding: 10px; border: 1px solid #ddd;"><strong>${priceChange > 0 ? '+' : ''}$${Math.abs(priceChange).toFixed(2)} (${((priceChange / previousPrice) * 100).toFixed(1)}%)</strong></td>
          </tr>
        </table>
        
        <p style="margin-top: 20px;">
          <a href="https://amazon.com/dp/${asin}" style="background-color: #FF9900; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">
            View on Amazon
          </a>
        </p>
        
        <p style="margin-top: 20px; color: #666; font-size: 12px;">
          You received this email because you're tracking this product. 
          Go to your tracker to manage your alerts.
        </p>
      `,
    };

    await sgMail.send(msg);

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ success: true, message: 'Email sent' }),
    };
  } catch (error) {
    console.error('Email error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: error.message }),
    };
  }
};
