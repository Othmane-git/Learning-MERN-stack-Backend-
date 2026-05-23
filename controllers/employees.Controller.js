const Employee = require("../model/Employee");


const getAllEmployees = async (req,res) => {
    const result = await Employee.find({}).exec();
    console.log(result);
    res.json(result);
}

const getEmployee = async (req,res) => {
    const username = req.params.username;
    const result = await Employee.find({"username":username}).exec();
    console.log(result);
    res.json(result);
}

const createEmployee = async (req,res) => {
    const newEmployee = {
        "firstname": req.body.firstname,
        "lastname": req.body.lastname
    };

    console.log(newEmployee)

    if (!newEmployee.firstname || !newEmployee.lastname) {
        return res.status(400).json({"message": "First and last names are required."});
    }

    const result = await Employee.create(newEmployee)

    res.json(result);
    res.status(201).json(result);
}

const updateEmployee = async (req,res) => {
    const username = req.body.username

    const firstname = req.body.firstname;
    const lastname = req.body.lastname;

    if (!firstname || !lastname) {
        return res.status(400).json({"message": "First and last names are required."});
    }

    const result = await Employee.findOneAndUpdate({"firstname":username},{"firstname":firstname,"lastname":lastname});

    console.log(result)

    res.json(result);
}

const deleteEmployee = async (req,res) => {
    const firstname = req.body.username;

    if (!firstname) {
        return res.status(400).json({"message": "First name is required."});
    }

    console.log(firstname)

    const result = await Employee.findOneAndDelete({"firstname":firstname});

    console.log(result)

    res.json(result);
}

module.exports = {getAllEmployees,
    getEmployee,
    createEmployee,
    updateEmployee,
    deleteEmployee
}
