function general(req, res, next) {
    console.log("req.cookies::",req.cookies);
    console.log("General Middleware Called:", req.url);
    next(); // Call the next middleware function in the stack
}


function ohvenkat(req, res, next) {
    console.log("Venkat Middleware Called:");
    next(); // Call the next middleware function in the stack
}
function tiffinsMiddleware(req, res, next) {
    console.log("Tiffins Middleware")
    next(); // Call the next middleware function in the stack
}
module.exports = {
    ohvenkat,
    tiffinsMiddleware,
    general,
};


/* what is the role of middlewares in web application
    =>middlewares are two types 1)pre-defined middlewares
                                2)custom middlewares
*/