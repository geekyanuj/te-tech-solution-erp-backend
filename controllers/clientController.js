
const asyncHandler = require("express-async-handler"); //this package is used to handle the try catch of async

const Client = require("../models/clientModel");





//desc Get all clients
//@route GET /api/clients
//access public
const getClients = asyncHandler(async (req, res) => {
    const clients = await Client.find();
    res.status(200).json({ clients });
})


//desc Create a client
//@route POST /api/clients
//access public
const createClient = asyncHandler(async (req, res) => {
    console.log("The request body is ", req.body);
    const { name, contactPerson, email, phone, billingAddress, shippingAddress, gstNumber, notes } = req.body;
    const client = await Client.create({
        name, contactPerson, email, phone, billingAddress, shippingAddress, gstNumber, notes
    });
    res.status(201).json({message: "Client created successfully", client});
})

//desc Update a client
//@route PUT /api/clients/:id
//access public
const updateClient = asyncHandler(async (req, res) => {
    const client = await Client.findById(req.params.id);
    if (!client) {
        res.status(404);
        throw new Error("Contact not found for this id");
    }
    const updatedClient = await Client.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.status(200).json({message: "Client updated successfully", updatedClient});
})


//desc Get a client
//@route GET /api/clients/:id
//access public
const getClient = asyncHandler(async (req, res) => {
    const client = await Client.findById(req.params.id);
    if (!client) {
        res.status(404);
        throw new Error("Contact not found for this id");

    }
    res.status(200).json(client);
})


//desc Delete a client
//@route DELETE /api/clients/:id
//access public
const deleteClient = asyncHandler(async (req, res) => {
    const client = await Client.findByIdAndDelete(req.params.id);
    if (!client) {
        res.status(404);
        throw new Error(`Contact not found for id ${req.params.id}`);
    }
    res.status(200).json({ message: "Client deleted successfully", client });
})


module.exports = { getClients, createClient, updateClient, getClient, deleteClient };