import express from 'express';
import router from './routes.js';
import dotenv from 'dotenv';
import { connectMongoDb } from './mongo.db.js';
dotenv.config();
const app = express();
const port = process.env.PORT || 8000;
app.use(express.json());
app.get("/health", (req, res) => {
    res.status(200).json({ message: "Funcionando" });
});
app.use(router);
async function startApp() {
    try {
        await connectMongoDb();
        console.log("MongoDB conectado");
        app.listen(port, () => {
            console.log("Servidor funcionando en el puerto", port);
        });
    }
    catch (error) {
        console.log(error);
    }
}
startApp();
