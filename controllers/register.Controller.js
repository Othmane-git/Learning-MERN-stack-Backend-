const User = require("../model/User");
const bcrypt = require("bcrypt");

const handleNewUser = async (req,res) => {
    const {username,password} = req.body

    if(!username || !password) return res.status(400).json({"message": "Username and password are required."});

    const duplicateUser = await User.findOne({username: username}).exec();

    if (duplicateUser) return res.sendStatus(409);

    try {

        const encryptedPassword = await bcrypt.hash(password, 10);


        const result = await User.create({
            "username":username,
            "password":encryptedPassword,
        });

        console.log(result);

        res.status(201).json({"success": `New username ${username} has been created!`})
    }catch(err){
        res.status(500).json({"message":err.message})
    }
}

module.exports = {handleNewUser};