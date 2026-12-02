import { Router } from 'express';

const partidasRoutes = Router();


const partidas = [
    {
        id: 1,
        jugador: "Carlos",
        numeroSecreto: 7,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    },
    {
        id: 2,
        jugador: "Ana",
        numeroSecreto: 3,
        intentos: 2,
        estado: "FINALIZADA",
        ganado: true
    }
];

const numeroRandom = () => Math.floor(Math.random() * 10) + 1;

let nextId = partidas.reduce((max, partidas) => Math.max(max, partidas.id), 0) + 1;

partidasRoutes.post("/", (req, res) => {
    const { jugador } = req.body;

    if (typeof jugador !== "string" || jugador.trim() === "") {
        return res.status(400).json({
            error: "El campo 'jugador' es obligatorio y debe ser un texto válido."
        });
    }

    const nuevaPartida = {
        id: nextId++,
        jugador: jugador.trim(),
        numeroSecreto: numeroRandom(),
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    };

    partidas.push(nuevaPartida);
    return res.status(201).json(nuevaPartida);
});

partidasRoutes.get("/", (req, res) => {
    return res.status(200).json(partidas);
});

partidasRoutes.patch("/:id/adivinar", (req, res) => {
    const id = Number(req.params.id);
    const { numero } = req.body;

    const partida = partidas.find((p) => p.id === id);
    if (!partida) {
        return res.status(404).json({
            error: `No se encontró la partida con id ${id}.`
        });
    }

    if (partida.estado === "FINALIZADA") {
        return res.status(400).json({
            error: "No se puede jugar en una partida que ya está FINALIZADA."
        });
    }

    if (typeof numero !== "number" || !Number.isInteger(numero) || numero < 1 || numero > 10) {
        return res.status(400).json({
            error: "El campo 'numero' debe ser un entero entre 1 y 10."
        });
    }

    partida.intentos += 1;

    if (numero < partida.numeroSecreto) {
        return res.status(200).json({
            mensaje: "El número secreto es mayor",
            partida
        });
    }

    if (numero > partida.numeroSecreto) {
        return res.status(200).json({
            mensaje: "El número secreto es menor",
            partida
        });
    }

    partida.estado = "FINALIZADA";
    partida.ganado = true;

    return res.status(200).json({
        mensaje: "¡Felicidades! Adivinaste el número secreto",
        partida
    });
});

export default partidasRoutes;