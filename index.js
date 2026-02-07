const express = require('express');
const app = express();
const cors = require('cors');
require('dotenv').config();

const productosRoutes = require('./routes/ruta');


app.use(express.json());
app.use(cors());

app.use('/api/productos', productosRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});