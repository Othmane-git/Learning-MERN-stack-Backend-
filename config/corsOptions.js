const PORT = process.env.PORT || 3500;

const whitelist = [`http://localhost:${PORT}`];

const corsOptions = {
    origin: (origin, callback) => {
        if (whitelist.indexOf(origin) !== -1 || !origin) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },

    optionsSuccessStatus: 200,
}

module.exports = corsOptions;