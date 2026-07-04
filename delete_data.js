const mysql=require('mysql2');
var connection=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'Shilpa@2004',
    database:'oxford'
});

connection.connect(function(err){
    connection.query("delete from faculty where faculty_name='John Doe';", function(err,result,fields){
        if(err) throw err;
        console.log(result);
    });
});

connection.connect(function(err){
    connection.query("delete from library where book_id=101;", function(err,result,fields){
        if(err) throw err;
        console.log(result);
    });
});

connection.connect(function(err){
    connection.query("delete from marks where student_name='pooja';", function(err,result,fields){
        if(err) throw err;
        console.log(result);
    });
});
module.exports=connection;