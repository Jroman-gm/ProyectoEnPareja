import { Tabla } from "../models/Quejas_Model.js";

Tabla.create({
    nombre:"Carlos",
    quejation:"Muchos anuncios",
    telefono:78787

})

export const test=()=> console.log ("LLAMANDO AL CONTROLADOR DE LA APP")