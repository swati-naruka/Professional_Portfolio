const express = require('express');
const body_parser = require('body-parser');
const nodeMailer = require('nodemailer');
const port = 8000;
const app = express();

app.use(express.static(__dirname));

app.get('/',(req, res)=>{
    res.sendFile(__dirname +'/index.html');
});
app.listen(port,()=>{
    console.log(`server is running at ${port}`);
});


