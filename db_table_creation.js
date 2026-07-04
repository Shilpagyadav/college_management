const mysql=require('mysql2');
var connection=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'Shilpa@2004',
    database:'OXFORD'
});

connection.connect(function(err){
    connection.query("CREATE TABLE FACULTY( faculty_name varchar(20),age int , gender varchar(10));", function(err,result,fields){
        if(err) throw err;
        console.log(result);
    });
});

connection.connect(function(err){
    connection.query("create table LIBRARY(book_id int , book_name varchar(25), author varchar(25), genre varchar(25));", function(err,result,fields){
        if(err) throw err;
        console.log(result);
    });
});

connection.connect(function(err){
    connection.query("create table marks(  student_name varchar(25), english int , maths int , science int );", function(err,result,fields){
        if(err) throw err;
        console.log(result);
    });
});
module.exports=connection;