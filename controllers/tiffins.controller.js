var tiffins = require("../tiffins.json"); // Importing tiffins data

function getTiffinDetailsByName(req, res) {
    console.log(req.params);
    var tif = tiffins.find((t) => {
       if(t.name.toUpperCase() === req.params.x.toUpperCase()) {
           return true;
       }
    });
    res.send(tif);
}

function getAllTiffins(req, res) {
    res.send(tiffins);
 }

 function getTiffins(req, res) {
     res.render("tiffins", {tiffins: tiffins});
 
 }

 /* function addTiffinsPage(req, res) {
    res.sendFile(__dirname+"/public/addTiffin.html");
} */


module.exports = {getTiffinDetailsByName, getAllTiffins, getTiffins}; // Exporting the function to get tiffin details by name
