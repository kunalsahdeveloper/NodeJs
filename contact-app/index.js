const express = require("express")

const app = express()
const mongoose = require('mongoose')

//include schema
const Contact = require("./models/contacts.models")

//include routers
const ContactsRouters = require("./routes/contacts.routes")
const  connectDB  = require("./config/database")
// import { connectDB } from "./config/database.js"


//Database conneection
connectDB()

//Middleware
app.set('view engine', 'ejs')
app.use(express.urlencoded({extended:false}))
app.use(express.static('public'))


//Routes 
app.use('/', ContactsRouters)


app.listen( 3000, ()=>{
    console.log("server started in 3000 port")
})