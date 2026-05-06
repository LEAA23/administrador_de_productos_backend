import app from "./server";
import colors from "colors";

const port = process.env.port || 4000;

app.listen(port, () => {
    console.log( colors.cyan.bold(`Servidor ejecutandose en el puerto ${port}`) )
})