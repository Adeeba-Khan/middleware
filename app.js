const express = require('express');
const app = express();
app.use((req,res,next)=>{
    res.user= "Guest";
    next();
});
app.use('/welcome',(req,res,next)=>{
    res.send(`<html>Welcome, ${res.user}! </html>`);
});
app.use((req,res,next)=>{
    res.status(404).send('<html>Page not found</html>')
});
app.listen(3000);