var express = require('express');
var app = express();
var  bodyParser = require('body-parser');
var cookieParser = require("cookie-parser")
var cors = require('cors');
var middlewares = require("./middlewares.js"); // Importing middlewares
var tiffins = require("./tiffins.json"); // Assuming 'tiffins' is a module for handling tiffin-related routes
var lunchs = require("./lunch.json"); // Assuming 'lunches' is a module for handling lunch-related routes
var users = require("./users.json")
var tiffinsRouter = require("./routes/tiffins.routes.js"); // Importing tiffins routes
//app.use(bodyParser.json());
app.use(cors()); // Enable CORS for all routes
app.set('view engine', 'pug'); // Set the view engine to Pug (formerly Jade)

app.use(bodyParser.json()); // javascript lo data vasthe
app.use(bodyParser.urlencoded({ extended: true }));//form direct ga submit chesthe
app.use(cookieParser());

app.post("/login", function(req,res){
    console.log(req.body);
    //console.log(users);
    if(checkCredentials(req.body)){
        res.cookie("username", req.body.username);
        res.cookie("password", req.body.password);
        res.sendFile(__dirname+ "/public/index.html");
    }
    else{
        res.send("<h1>Po Bey</h1>");
    }

    /* res.send("Parigethura Babu......"); */
    
});

app.use(authenticate);
app.use(express.static(__dirname + "/public")); // Serve static files from the 'public' directory
app.use(express.static(__dirname + "/general")); // Serve static files from the 'general' directory



app.use(middlewares.general); // Use the general middleware for all routes
//app.use("/tiffins", middlewares.tiffinsMiddleware, tiffinsRouter); // Use the tiffins routes under the '/tiffins' path

function checkCredentials(loginUser){

    var x = users.find(function(user){
        if(user.username == loginUser.username && 
            user.password == loginUser.password){
           return true
        }else{
            return false
        }

    });
    return x;
}



function authenticate(req, res, next){
    /* console.log("cookies::",req.cookies); */
    console.log(req.cookies);
    if(checkCredentials(req.cookies)){
        next();
    }
    else{
        res.sendFile(__dirname+"/public/login1.html");
    }
    
}
app.use("/tiffins", authenticate, tiffinsRouter);


/* app.get("/login", function(req, res) {
    res.sendFile(__dirname + "/public/login.html");
});

app.get("/signup", function(req, res) {
    res.sendFile(__dirname + "/public/registration.html");
});

app.get("/forgot", function(req, res) {
    res.sendFile(__dirname + "/public/forgot.html");
}); */

/* app.get("/rest-logo.png", function(req, res) {
    res.sendFile(__dirname + "/public/rest-logo.png");
}); */


app.get("/venkat", middlewares.ohvenkat, authenticate, function(req, res) {
    //res.send("Hello Venkat, Welcome to ExpressApp");
    res.render("venkat",{greeting: "Good Morning Venkat!!!!", 
    courses:["JavaScript", "Node.js", "Express.js", "MongoDB", "React.js", "Angular.js", "Vue.js"]});
});



//console.log(Array.isArray(tiffins));
//console.log(typeof tiffins);

//  app.get("/", function(req, res) {
//       //console.log("Express app is running successfully!");
//      //res.send('Express app is running successfully!');
//     //res.render("index");
//     res.sendFile(__dirname + "/public/home.html");
//  });


app.get("/getLunchByName/:y", function(req, res) {
    console.log(req.params);
    var lun = lunchs.find((l) => {
       if(l.name.toUpperCase() === req.params.y.toUpperCase()) {
           return true;
       }
    });
    res.send(lun);

});

// app.get("/idli", function(req, res) {
//     var idli = tiffins.find((t) => {
//        if(t.name === "Idli") {
//            return true
//        }
//     });
//     res.send(idli); 
// });


//app.post();

app.get("/addStudent", function(req, res) {
    console.log(req.params);
    console.log(req.query);
    res.send("Hello");
});

app.post("/addStudent", function(req, res) {
    console.log("/add student called");
    console.log(req.params);
    console.log(req.query);
    console.log(req.body);
    res.send("New student added successfully!");
});

app.listen(4200, function() {
    console.log("My Server is running on port 4200");
});


/* CRUD
Create, Read, Update, Delete 
// CRUD operations are typically used in RESTful APIs to manage resources.\

Create == post
Read == get
Update == put/patch
Delete == delete

MVC == Model, View, Controller

Model == Data layer (Database)
View == Presentation layer (UI)
Controller == Business logic layer (Server-side logic)

*/

