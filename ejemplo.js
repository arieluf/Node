// Ejemplo conceptual en Node.js / Express
app.post('/api/optimizar-agua', async (req, res) => {
    const { caudal_ciudad, caudal_agricultura, fuente } = req.body;
    
    // 1. Consultar tu base de datos SQL (tus reglas de negocio)
    const datosFuente = await db.query('SELECT * FROM fuentes_hidricas WHERE nombre = $1', [fuente]);
    
    // 2. Ejecutar tu lógica de optimización (minimizar diferencia de costo)
    const resultadoOptimo = calcularOptimizacion(caudal_ciudad, caudal_agricultura, datosFuente);
    
    // 3. La IA redacta la respuesta profesionalmente
    const respuestaIA = await generarRespuestaConIA(resultadoOptimo, datosFuente.norma_referencia);
    
    res.json({ exito: true, datos: resultadoOptimo, explicacion: respuestaIA });
});
