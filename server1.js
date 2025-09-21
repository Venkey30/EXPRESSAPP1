var express = require('express');
var app = express();

app.get("/", function(req, res) {
    //console.log("Express app is running successfully!");
    res.send('Express app is running successfully on port 4500!');
});

app.listen(4500, function() {
    console.log("My Server is running on port 4500");
});