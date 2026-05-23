const User = require("../model/User");

const jwt = require("jsonwebtoken");

const handleRefreshToken = async (req, res) => {
    const cookies = req.cookies
    console.log(cookies)
    if (!cookies?.jwt) return res.sendStatus(401);
    console.log(cookies.jwt);

    const refreshToken = cookies.jwt
    const targetUser = await User.findOne({"refreshToken": refreshToken}).exec();

    console.log(targetUser)
    if (!targetUser) return res.sendStatus(403);// FORBIDDEN

    jwt.verify(
        refreshToken,
        process.env.REFRESH_TOKEN_SECRET,
        (err, decoded) => {
            if (err || targetUser.username !== decoded.username) { console.log(decoded.username, err); return res.sendStatus(403) }
            const roles = Object.values(targetUser.roles);

            const accessToken = jwt.sign(
                { "UserInfo": { "username": decoded.username, "roles": roles } },
                process.env.ACCESS_TOKEN_SECRET,
                { expiresIn: "30000s" }
            );

            res.json({ accessToken });
        }
    )
}

module.exports = { handleRefreshToken };