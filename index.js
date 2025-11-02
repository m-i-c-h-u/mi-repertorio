const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3000

app.use(express.json());
app.use(express.static('public'));

const FILE = 'repertorio.json';


app.get('/canciones', (req, res) => {
    const canciones = JSON.parse(fs.readFileSync(FILE, 'utf-8'));
    res.json(canciones);
});

app.post('/canciones', (req, res) => {
    const nueva = req.body;
    const canciones = JSON.parse(fs.readFileSync(FILE, 'utf-8'));
    nueva.id = Date.now();
    canciones.push(nueva);
    fs.writeFileSync(FILE, JSON.stringify(canciones, null, 2));
    res.send('Canción agregada');
});

app.put('/canciones/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const nueva = req.body;
    try {
    let canciones = JSON.parse(fs.readFileSync(FILE, 'utf-8'));

    canciones = canciones.map(cancion => 
        cancion.id === id ? {...cancion, ...nueva, id } : cancion
    );

    fs.writeFileSync(FILE, JSON.stringify(canciones, null, 2));
    res.send('Canción actualizada');
    }
    catch (error) {
        console.error("Error en PUT", error);
        res.status(404).send('Error en PUT');
    }
    });

app.delete('/canciones/:id', (req, res) => {
    const id = parseInt(req.params.id);
    try {
    let canciones = JSON.parse(fs.readFileSync(FILE, 'utf-8'));
    canciones = canciones.filter(cancion => cancion.id !== id
    );

    fs.writeFileSync(FILE, JSON.stringify(canciones, null, 2));
    res.send('Canción eliminada');
    }
    catch (error) {
        console.error("Error en DELETE", error);
        res.status(404).send('Error en DELETE');
    }
    });

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
