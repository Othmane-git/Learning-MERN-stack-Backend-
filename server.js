require("dotenv").config();

const express = require("express");
const app = express();
const path = require("path");
const cors = require("cors");

const corsOptions = require("./config/corsOptions")

const {logMiddleware} = require("./middleware/logEvents");

const {errorMiddleware} = require("./middleware/errorHandlers");

const verifyJWT = require("./middleware/verifyJWT");

const cookieParser = require("cookie-parser");

const mongoose = require("mongoose");
const connectDB = require("./config/dbConnection")

const PORT = process.env.PORT || 3500;

//Connect to MongoDB
connectDB();

app.use(logMiddleware);

app.use(cors(corsOptions));

app.use(express.urlencoded({extended:false}));

app.use(express.json());

app.use(cookieParser());

app.use(express.static(path.join(__dirname,"/public")));
//routes
app.use("/",require("./routes/root"));
app.use("/register",require("./routes/register"));
app.use("/authorization",require("./routes/authorization"));
app.use("/refresh",require("./routes/refresh"));
app.use("/logout",require("./routes/logout"));

//app.use(verifyJWT);
app.use("/employees",require("./routes/api/employees"),);

app.all('/{*splat}',(req,res) => {
    res.status(404).sendFile(path.join(__dirname,"views","404.html"))
})

app.use(errorMiddleware)

mongoose.connection.once("open",() => {
    console.log("Connected to MongoDB");
    app.listen(PORT,() => console.log(`Server running on port ${PORT}`));
})


