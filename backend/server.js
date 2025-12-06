const express=require('express');
const cors=require('cors');
const app=express();
const mysql=require('mysql');

app.use(cors());
app.use(express.json());

const db=mysql.createConnection({

    host:'localhost',
    user:'root',
    password:'password',
    database:'todolistdb'
});

db.connect((err)=>{
    if(err){
        console.error('Error connecting to database:',err);
        return 

        }
    else{
        console.log('Connected to database');
    }
});
app.get('/',(req,res)=>{
    db.query('SELECT * FROM todos',(err,results)=>{

        if(err){
            console.error('Error fetching todo items:',err);
            res.status(500).send('Error fetching todo items');
        }else{
            res.status(200).json(results);
        }
    });
});
app.post('/add-item',(req,res)=>{
    const todoItem=req.body;
    console.log('Received todo item:', todoItem);
    db.query('INSERT INTO todos (text) VALUES (?)',[todoItem.text],(err,result)=>{
        if(err){
            console.error('Error inserting todo item:',err);
            res.status(500).send('Error inserting todo item');
        }else{
            res.status(200).send('Todo item added successfully');
        }
    res.send('Todo item received');
});

app.listen(3000,()=>{
    console.log('Server is running on port 3000');
});