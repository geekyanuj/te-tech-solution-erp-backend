//desc Get all clients
//@route GET /api/clients
//access public
const getClients = (req,res)=>{
    res.status(200).json({message:"Get all clients"});
}


//desc Create a client
//@route POST /api/clients
//access public
const createClient = (req,res)=>{
    console.log("The request body is ", req.body);
    const {name, contactPerson, email, phone, billingAddress, shippingAddress, gstNumber, notes} = req.body;
    if(!name || !billingAddress || !shippingAddress ){
        res.status(400);
        throw new Error("Some fields are mandatory !");
    }
    res.status(200).json({message:`Created a client with name ${req.body.name}`});
}

//desc Update a client
//@route PUT /api/clients/:id
//access public
const updateClient = (req,res)=>{
    res.status(200).json({message:`Update client for ${req.params.id}`});
}


//desc Get a client
//@route GET /api/clients/:id
//access public
const getClient = (req,res)=>{
    res.status(200).json({message:`Get client for ${req.params.id}`});
}


//desc Delete a client
//@route DELETE /api/clients/:id
//access public
const deleteClient = (req,res)=>{
    res.status(200).json({message:`Delete client for ${req.params.id}`});
}


module.exports = {getClients, createClient, updateClient, getClient, deleteClient};