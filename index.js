require('dotenv').config(); // טוען משתנים מקובץ .env (במחשב המקומי)
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000; // ב-Render הפורט מגיע ממשתנה סביבה

// endpoint אחד: מחזיר את רשימת השירותים בחשבון Render
app.get('/', async (req, res) => {
  try {
    const response = await fetch('https://api.render.com/v1/services?limit=20', {
      headers: {
        accept: 'application/json',
        authorization: `Bearer ${process.env.RENDER_API_KEY}` // המפתח ממשתנה סביבה, לא בקוד
      }
    });
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));