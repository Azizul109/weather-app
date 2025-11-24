require('dotenv').config();
const express = require('express');
const axios = require('axios');

const app = express();
const PORT = 5000;

app.get('/weather', async (req, res) => {
  const city = req.query.city;
  console.log('ppp', city);
  
  const apiKey = process.env.OPENWEATHER_API_KEY;

  console.log('api', apiKey);
  
  const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`;

  try {
    const response = await axios.get(url);

    console.log("Weather API Data:", response.data);

    res.json({
      success: true,
      data: response.data
    });

  } catch (error) {
    console.log("Weather API Error:", error.response?.data || error.message);

    res.status(500).json({
      success: false,
      error: error.response?.data || error.message
    });
  }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));