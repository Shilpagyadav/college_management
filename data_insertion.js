const mysql=require('mysql2');
var connection=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'Shilpa@2004',
    database:'oxford'
});

connection.connect(function(err){
    connection.query("insert into faculty values( 'John Doe', 30, 'Male'),('RangaRaju',25,'Male'),('Alice Johnson', 35, 'Female');", function(err,result,fields){
        if(err) throw err;
        console.log(result);
    });
});

connection.connect(function(err){
    connection.query("insert into library values(101, 'physics', 'RS Agarwal', 'fifth'),(102, 'chemistry', 'OP Tandon', 'sixth'),(103, 'biology', 'NCERT', 'seventh');", function(err,result,fields){
        if(err) throw err;
        console.log(result);
    });
});

connection.connect(function(err){
    connection.query("insert into marks values('pooja',87,90,100),('rohit',85,88,92),('priya',92,85,88);", function(err,result,fields){
        if(err) throw err;
        console.log(result);
    });
});
module.exports=connection;