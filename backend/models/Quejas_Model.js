import { Schema, model } from "mongoose";
const Quejas_Esqueleto= new Schema({

    nombre:String,
    quejation:String,
    Telefono:Number
})

export const Tabla = new model("Tabla de Quejas", Quejas_Esqueleto)