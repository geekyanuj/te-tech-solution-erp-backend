const express = require("express");
const errorHandler = require("./middleware/errorHandler");
const dotenv = require("dotenv").config();

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json()); //this middleware will provide the parser for body, for sending 
app.use("/api/clients",require("./routes/clientsRoutes"));
app.use(errorHandler); // errorHandler middleware

app.listen(port,()=>{
    console.log(`Server running on port ${port}`);
});