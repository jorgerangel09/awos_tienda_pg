const pool = require('../config/db'); 

const getProductos = async (req, res) => {
    try {
        console.log('Intentando ejecutar consulta SELECT...');
        const result = await pool.query('SELECT * FROM productos');
        console.log('Consulta exitosa. Filas encontradas:', result.rows.length);
        res.json(result.rows);
    } catch (error) {
        console.error('Error detallado en getProductos:', error);
        res.status(500).json({ error: 'Error al leer BD' });
    }
}; 

const getProductoById = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query('SELECT * FROM productos WHERE id = $1', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }
        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al leer BD' });
    }
};

const postProductos = async (req, res) => {
    const { nombre, precio, stock } = req.body;

   if (!nombre || typeof nombre !== 'string' || nombre.trim() === '' ){
        return res.status(400).json({ error: 'Nombre inválido' });
   }
   if (isNaN(precio) || parseFloat(precio) <= 0) {
        return res.status(400).json({ error: 'Precio inválido' });
   }
   if (isNaN(stock) || parseInt(stock) < 0 || !Number.isInteger(parseInt(stock))) {
        return res.status(400).json({ error: 'Stock inválido' });
   }

    try {
        const query = 'INSERT INTO productos (nombre, precio, stock) VALUES ($1, $2, $3) RETURNING *';
        const values = [nombre, parseFloat(precio), parseInt(stock)];

        const { rows } = await pool.query(query, values);
        res.status(201).json(rows[0]);
    } catch (error) {
        console.error('Error detallado:', error);
        res.status(500).json({ error: 'Error al insertar en BD' });
    }
};

const putProductos = async (req, res) =>{
    const {id} = req.params;
    const {precio, stock} = req.body;

    if (isNaN(precio) || parseFloat(precio) < 0){ 
        return res.status(400).json({ error: 'Precio inválido'});
    }
    if (isNaN(stock) || parseInt(stock) < 0 || !Number.isInteger(parseInt(stock))){ 
        return res.status(400).json({ error: 'Stock inválido'});
    }

    try{
        const result = await pool.query('UPDATE productos SET precio = $1, stock = $2 WHERE id = $3 RETURNING *', [parseFloat(precio), parseInt(stock), id]);
        if (result.rowCount === 0){
        return res.status(404).json({ error:'Producto no encontrado'});
    }
    res.json({ mensaje: 'Producto actualizado con éxito', id, precio: parseFloat(precio), stock: parseInt(stock)});
    }catch (error){
        console.error('Error detallado:', error);
        res.status(500).json({error: 'Error al querer actualizar un producto'});
    }
};

const deleteProductos = async (req, res) =>{
    const {id} = req.params;
    
    try{
        const result = await pool.query('DELETE FROM productos WHERE id = $1 RETURNING *', [id]);
        if (result.rowCount === 0){
            return res.status(404).json({error: 'Producto no encontrado'});
        }
        res.json({ mensaje: 'Producto eliminado correctamente'});
    }catch (error){
        console.error(error);
        res.status(500).json({ error: 'Error al querer eliminar un producto'});
    }
};


module.exports = {
    getProductos,
    getProductoById,
    postProductos,
    putProductos,
    deleteProductos
};