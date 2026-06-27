

const { log } = require('console')
const express = require('express')
const bodyParser = require('body-parser')

const Student = require('./model/student')
const mongoose = require('mongoose')

const app = express()
const port = 5000

mongoose.connect('mongodb://127.0.0.1:27017/studentDB')


app.set('view engine', 'ejs')
app.use(bodyParser.urlencoded({extended:true}))

app.get('/', async(req,res)=>{
    const students = await Student.find()
    res.render('index',{students})
})

app.post('/save', async (req,res)=>{

    const {rollNo, name, degree, city} = (req.body);

    const students = new Student({rollNo, name, degree, city})

    await students.save()

    res.redirect('/')
    
})
// Edit Route (GET) - Loads the edit form
app.get('/edit/:id', async (req, res) => {
  const student = await Student.findById(req.params.id);
  res.render('edit', { student });
});

// Edit Route (POST) - Saves the edited data
app.post('/edit/:id', async (req, res) => {
  const { rollNo, name, degree, city } = req.body;
  await Student.findByIdAndUpdate(req.params.id, { rollNo, name, degree, city });
  res.redirect('/');
});

// Delete Route - Deletes the student
app.get('/delete/:id', async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.redirect('/');
});


app.listen(port, ()=>{log(`Server Running on Port : ${port}`)})