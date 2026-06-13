const express = require('express');
const cors = require('cors');
require('dotenv').config();

const nhlRoutes = require('./routes/nhlRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', nhlRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});