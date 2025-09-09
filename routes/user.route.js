const express = require('express');
// const customerModel = require('../models/user.model')
const {getSignup, postRegister, getSignIn,postLogin,getDashboard} = require("../controllers/user.controller")
const router = express.Router();

router.get('/signup', getSignup);
router.post('/signup', postRegister)
router.get('/signin', getSignIn)
router.post('/signin', postLogin)
router.get('/dashboard', getDashboard )
module.exports = router