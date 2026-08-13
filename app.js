import express from 'express';
import "dotenv/config";

const app = express();
const port = process.env.PORT || 3000;


const aprendices = [
  {
    id: 1,
    nombre: "Dilan Santiago",
    edad: 20,
    correo: "dilan.santiago@soy.sena.edu.co",
    imagenperfil: "url foto"
  },
  {
    id: 2,
    nombre: "María Camila Gómez",
    edad: 19,
    correo: "maria.gomez@soy.sena.edu.co",
    imagenperfil: "url foto"
  },
  {
    id: 3,
    nombre: "Juan Esteban Martínez",
    edad: 22,
    correo: "juan.martinez@soy.sena.edu.co",
    imagenperfil: "url foto"
  }
];

// Ruta para obtener todos los aprendices//
app.get("/aprendices", (req, res) => {
  res.json(aprendices);
});

//  RUTA DINÁMICA //
app.get("/aprendices/:id", (req, res) => {
  const idParam = parseInt(req.params.id); // Convertimos el parámetro recibido (string) a número

  // aprendiz que coincida con ese ID //
  const aprendizEncontrado = aprendices.find(a => a.id === idParam);

  // error //
  if (!aprendizEncontrado) {
    return res.status(404).json({ mensaje: "Aprendiz no encontrado" });
  }

  res.json(aprendizEncontrado);
});

app.listen(port, () => {
  console.log(`Servidor funcionando en el puerto: ${port}`);
});