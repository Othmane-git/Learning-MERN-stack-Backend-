const {logEvents} = require("./logEvents");

const errorMiddleware = (err,req,res,next) => {
    const message = `${err.name}: ${err.message}`
    logEvents(message,"errLog.txt")
    console.error(err.stack);
    res.status(500).send(err.message);
}


module.exports = {errorMiddleware};
