const mysql=require('mysql2');
var connection=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'Shilpa@2004',
    database:'oxford'
});

connection.connect(function(err){
    connection.query("SELECT * FROM faculty;", function(err,result,fields){
        if(err) throw err;
        console.log(result);
    });
});

connection.connect(function(err){
    connection.query("SELECT * FROM library;", function(err,result,fields){
        if(err) throw err;  
        console.log(result);
    });
});

connection.connect(function(err){
    connection.query("SELECT * FROM marks;", function(err,result,fields){
        if(err) throw err;
        console.log(result);
    });
});
module.exports=connection;