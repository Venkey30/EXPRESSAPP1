var express = require('express');
var router = express.Router();
var tiffins = require("../tiffins.json"); // Assuming 'tiffins' is a module for handling tiffin-related data
var tiffinsObject = require("../controllers/tiffins.controller.js"); // Importing the controller function
var getAllTiffins = require('../controllers/tiffins.controller.js');

//router.get("/addTiffins", tiffinsObject.addTiffinsPage); // Using the controller function to render the add tiffin page

router.get("/", tiffinsObject.getTiffins); // Using the controller function to render the tiffins page

router.get("/getAllTiffins", tiffinsObject.getAllTiffins); // Using the controller function to get all tiffins

router.get("/getTiffinByName/:x", tiffinsObject.getTiffinDetailsByName); // Using the controller function to get tiffin details by name
module.exports = router;