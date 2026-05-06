import express from "express";
import colors from "colors";
import cors, { CorsOptions } from "cors";
import router from "./routes/router";
import db from "./config/db";

import swaggerUi from "swagger-ui-express";
import swaggerSpec, { swaggerUiOptions } from "./config/swagger";
import morgan from "morgan";


//Instancia de express
const app  = express();

//Configuracion de CORS
const allowedDomains = ["http://localhost:5173"];
const corsOptions : CorsOptions = {
    origin: function(origin, callback) {
        if(allowedDomains.indexOf(origin) !== -1) {
            callback(null, true);
        } else {
            callback(new Error("Dominio no permitido"));
        }
    }
}

app.use( cors(corsOptions) );

//Habilitar la recuperacion de los datos en los endpoints
app.use(express.json());

export const autenticateConection = async() => {

    try {
        db.authenticate();
        console.log( colors.blue( "Se ha conectado de forma correcta a la base de datos") );
        // await db.sync({force: true})
        db.sync();

    } catch (error) {
        console.log( colors.red( `Hubo un error al conectar la base de datos`) );
    }

}

autenticateConection();

app.use( morgan("dev") );

app.use("/api/products", router);

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions));

// app.get("/api", (req, res) => {
//     res.json({
//         msg: 'Desde api'
//     })
// })

export default app;

