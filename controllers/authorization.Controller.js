const User = require("../model/User")

const bcrypt = require("bcrypt");

const jwt = require("jsonwebtoken");

const handleAuthorization = async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) return res.status(400).json({ "message": "Username and password are required." });

    const targetUser = await User.findOne({username}).exec();

    if (!targetUser) return res.sendStatus(401);

    try {
        const uncryptedPassword = await bcrypt.compareSync(password, targetUser.password)

        if (!uncryptedPassword) {
            return res.sendStatus(401);
        }

        const roles = Object.values(targetUser.roles);

        const accessToken = jwt.sign(
            {
                "UserInfo": {
                    "username": targetUser.username,
                    "roles": roles
                }
            },
            process.env.ACCESS_TOKEN_SECRET,
            { "expiresIn": "30000s" },
        );

        const refreshToken = jwt.sign(
            { "username": targetUser.username },
            process.env.REFRESH_TOKEN_SECRET,
            { "expiresIn": "1d" },
        );

        targetUser.refreshToken = refreshToken;

        targetUser.save();

        res.cookie("jwt", refreshToken, { httpOnly: true, sameSite: "None", maxAge: 24 * 60 * 60 * 1000 });
        res.json({ accessToken })
    } catch (err) {
        res.status(500).json({ "message": err.message })
    }
}

module.exports = { handleAuthorization };