// import express from "express"
const express = require("express")
const router = express.Router()

router.get('/',async (req, res) => { 

    const contacts = await Contact.find()
    // res.json(contacts)
    res.render('home', { contacts })
})

router.get('/show-contact/:id', async (req, res) => { 

    const contact = await Contact.findOne( { _id: req.params.id })
    // Or can be done like this
    // const contact = await Contact.findById(req.params.id)

    // res.json(contact)
    res.render('show-contact', { contact })
})

router.get('/add-contact', (req, res) => {
    res.render('add-contact')
})
router.post('/add-contact', async (req, res) => {
    const contact = await Contact.insertOne({
        first_name: req.body.first_name,
        last_name: req.body.last_name,
        email : req.body.email,
        phone: req.body.phone,
        address: req.body.address,
    })
    //or we can use as this . here "create" is mongoose method. nt mongoDB
    // await Contact.create(req.body)
    // here variable name is same so be directly use req.body


    // res.send(req.body)
    res.redirect("/")

})

router.get('/update-contact/:id', async (req, res) => {  
    
    const contact =  await Contact.findById({ _id : req.params.id})
    res.render('update-contact', { contact })
})

router.post('/update-contact/:id', async (req, res) => {

    await Contact.findByIdAndUpdate(req.params.id, req.body) 

    // //OR we can do like this 
    // const {first_name, last_name, email, phone, address } = req.body //this should be in same sequence as for the from data
    // await Contact.findByIdAndUpdate(req.params.id, {first_name, last_name, email, phone, address })

    res.redirect('/')
})
router.get('/delete-contact/:id', async (req, res) => {

    await Contact.findByIdAndDelete(req.params.id)
    res.redirect('/')

})

// export default router
module.exports = router