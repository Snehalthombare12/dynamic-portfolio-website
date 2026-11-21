var express=require('express');
var app=express();


// var conn=mysql.createConnection({
//     host:'localhost',
//     user:'root',
//     password:'root',
//     database:'alexa_rivera'
// });

var fileupload=require('express-fileupload');


app.use(express.static('public'));
app.use(express.urlencoded({extended:true}))

app.use(fileupload());


const webrouter=require("./routes/website")
const adminrouter=require("./routes/admin")

app.use("/",webrouter);
app.use("/admin",adminrouter);




app.listen(3000);