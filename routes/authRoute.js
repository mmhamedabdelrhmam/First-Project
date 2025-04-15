const router = require("express").Router();
const {RegisterUserCtrl,LoginUserCtrl} = require("../controllers/authController");


router.post("/register",RegisterUserCtrl);

router.post("/login",LoginUserCtrl);

module.exports =router;