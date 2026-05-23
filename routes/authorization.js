const express = require("express");
const router = express.Router();
const authorizationController = require("../controllers/authorization.Controller");

router.post("/",authorizationController.handleAuthorization);

module.exports = router;