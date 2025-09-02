import express from "express";
import { PORT } from "./config.js";
import { mongoDbURL, PORT } from "./config.js";

const app = express();



app.get ('/', (request, response) => {
    console.log(request);
    return response.status(234).send("Hello World");
});

mongoose.connnect(mongoDbURL)
    .then(() => {
        console.log("App connected to database")
        app.listen(PORT, () => {
            console.log(`App is listening to port: ${PORT}`);
        });
    })
    .catch((error) => {
        console.log(error);
    });