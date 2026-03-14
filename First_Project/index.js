const express = require('express')
const app = express();

app.listen(3000, ()=>{
    console.log("sucessfully conneced port 3000");
})

app.set('view engine', 'ejs')
app.use(express.json())
app.use(express.urlencoded({extended: false}))

app.get('/',(req, res) =>{
    res.jsonp({name:'YahuBaba', age: 25})
})
// app.post('/about', (req, res) =>{
//     res.send(req.body)
// })
// app.post('/about', (req, res) =>{
//     res.send(req.path)
// })


app.get('/about', (req, res) =>{
    if(req.is('application/json')){
        res.send("Valid JSON Data")
    }else if(req.is('text/html')){
        res.send("Html Data")
    }else{
        res.status(400).send("Unsupported content-type")
    }
})


// app.get('/',(req, res) => {
//     res.send("Hello?")
// })


// //pass value through route Parameters
// app.get('/about/:id', (req, res) => {
//     res.send(req.params)
// })
// app.get('/about/:userid/book/:bookid', (req, res) => {
//     res.send(req.params.userid)
// })

// //queryParameter
// app.get('/search', (req, res) =>{
//     const name = req.query.name

//     // res.send(req.query)
//     // res.send(')
// })




// // // expressJs response methods
// // res.send()
// // res.json()
// // res.jsonp() ->> jsonp (JSON with padding)
// // res.render()
// // res.redirect()
// // res.download()
// // res.sendFile()
// // res.end()
// // res.sendStatus()
// // res.set();
// // res.get();

// app.set('view engine', 'ejs')
// app.get('/user',(req, res) =>{
//     res.render('user')
// })


// expressJS request Properties & Methods

// req.params
// .query 
// .body 
// .cookies and so on