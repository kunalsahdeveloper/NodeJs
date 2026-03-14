const express = require('express')
const app = express()

app.set('view engine', 'ejs')
app.use(express.urlencoded({extended:false}))

app.use(express.static('public'))

app.get('/',(req, res) =>{
    res.send("<h1>home Page</h1>")
})
app.get('/about',(req, res) =>{
    res.render("about",{title:"About Page", message:"welcome this is message from para givemn"})
})

app.get('/form', (req,res) =>{
    res.render('form', {message:null})
})
// app.post('/submit', (req, res) =>{
//     const name = req.body.myname
//     const message = `Hello, ${name}  you submitted the form`;
//     res.send(message)
// })
app.post('/submit', (req, res) =>{
    const name = req.body.myname
    const message = `Hello, ${name}  you submitted the form`;
    res.render('form',{message:message})
})

app.listen(3000, () =>{
    console.log("sever connected in 3000")
})
