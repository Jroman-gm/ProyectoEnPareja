import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { test } from "./backend/controllers/Queja_controller.js";

//conexion a la base de datos

dotenv.config();
mongoose.connect(process.env.url_db)
.then(()=>console.log("La conexion funciona"))
.catch(()=>console.log("Conexion Fallida"))

//creacion de servidor

const app = express();
app.use(cors());

app.listen(4000,()=>console.log( "funciona el servidor"))

test();