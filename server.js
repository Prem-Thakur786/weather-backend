import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const app = express();
app.use(cors());

// ✅ Test route (VERY IMPORTANT for Railway)
app.get("/", (req, res) => {
  res.send("Weather backend is running 🚀");
});

const API_KEY = process.env.OPENWEATHER_API_KEY;

// ❌ safety check
if (!API_KEY) {
  console.error("OPENWEATHER_API_KEY is missing!");
}

app.get("/weather", async (req, res) => {
  try {
    const city = req.query.city;

    if (!city) {
      return res.status(400).json({
        message: "City is required",
      });
    }

    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather",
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
    console.log(error?.response?.data || error.message);

    res.status(500).json({
      message: "Error fetching weather",
    });
  }
});

// ✅ FIX: fallback port (IMPORTANT for Railway)
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});