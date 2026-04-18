const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let juegos = [
    { id: 101, titulo: "Smach bros", plataforma: "Nintendo Switch" },
    { id: 205, titulo: "God of War", plataforma: "PlayStation" },
    { id: 347, titulo: "Halo", plataforma: "Xbox" },
    { id: 589, titulo: "Spider-Man", plataforma: "PlayStation" },
    { id: 762, titulo: "Mario Kart", plataforma: "Nintendo Switch" }
];

function generarId() {
    let nuevoId;
    do {
        nuevoId = Math.floor(Math.random() * 1000);
    } while (juegos.some(j => j.id === nuevoId));
    return nuevoId;
}

// GET todos
app.get('/juegos', (req, res) => {
    res.json(juegos);
});

// POST agregar
app.post('/juegos', (req, res) => {
    const { titulo, plataforma } = req.body;

    if (!titulo || !plataforma) {
        return res.status(400).json({ mensaje: "Faltan datos" });
    }

    const nuevoJuego = {
        id: generarId(),
        titulo,
        plataforma
    };

    juegos.push(nuevoJuego);
    res.status(201).json(nuevoJuego);
});

// GET por ID
app.get('/juegos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const juego = juegos.find(j => j.id === id);

    if (!juego) {
        return res.status(404).json({ mensaje: "Juego no encontrado" });
    }

    res.json(juego);
});

// DELETE
app.delete('/juegos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = juegos.findIndex(j => j.id === id);

    if (index === -1) {
        return res.status(404).json({ mensaje: "Juego no encontrado" });
    }

    const eliminado = juegos.splice(index, 1);
    res.json({ mensaje: "Juego eliminado", juego: eliminado[0] });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:30003000${PORT}`);
});