const User = require("../model/User")

const fsPromises = require("fs").promises;
const path = require("path");

const handleLogout = async (req,res) => {
    const cookies = req.cookies

    if(!cookies?.jwt) return res.sendStatus(204);

    const refreshToken = cookies.jwt
    const targetUser = await User.findOne({refreshToken}).exec();

    if (!targetUser) {
        res.clearCookie("jwt",{httpOnly: true, maxAge: 24*60*60*1000})
        return res.sendStatus(204);
    }
    
    targetUser.refreshToken = "";

    const result = await User.save();

    res.clearCookie("jwt",{httpOnly: true, sameSite: "None",secure: true})
    res.sendStatus(204);
}

module.exports = {handleLogout};