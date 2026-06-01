import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const app = express();
app.use(cors());

const API_KEY = process.env.OPENWEATHER_API_KEY;

// 🌤️ Weather API route
app.get("/weather", async (req, res) => {
  try {
    const city = req.query.city;

    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather`,
      {
        params: {
          q: city,
          units: "metric",
          appid: API_KEY,
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching weather",
    });
  }
});

// 🚀 Start server
app.listen(process.env.PORT, () => {
  console.log(
    `Server running on port ${process.env.PORT}`
  );
});