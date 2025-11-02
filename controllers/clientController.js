
const asyncHandler = require("express-async-handler"); //this package is used to handle the try catch of async


//desc Get all clients
//@route GET /api/clients
//access public
const getClients = asyncHandler(async(req,res)=>{
    res.status(200).json({message:"Get all clients"});
})


//desc Create a client
//@route POST /api/clients
//access public
const createClient = asyncHandler(async(req,res)=>{
    console.log("The request body is ", req.body);
    const {name, contactPerson, email, phone, billingAddress, shippingAddress, gstNumber, notes} = req.body;
    if(!name || !billingAddress || !shippingAddress ){
        res.status(400);
        throw new Error("Some fields are mandatory !");
    }
    res.status(200).json({message:`Created a client with name ${req.body.name}`});
})

//desc Update a client
//@route PUT /api/clients/:id
//access public
const updateClient = asyncHandler(async(req,res)=>{
    res.status(200).json({message:`Update client for ${req.params.id}`});
})


//desc Get a client
//@route GET /api/clients/:id
//access public
const getClient = asyncHandler(async(req,res)=>{
    res.status(200).json({message:`Get client for ${req.params.id}`});
})


//desc Delete a client
//@route DELETE /api/clients/:id
//access public
const deleteClient = asyncHandler(async(req,res)=>{
    res.status(200).json({message:`Delete client for ${req.params.id}`});
})


module.exports = {getClients, createClient, updateClient, getClient, deleteClient};