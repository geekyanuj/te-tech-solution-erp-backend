const mongoose = require("mongoose");

const clientSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "Client Name is required"],
    },
    email: {
        type: String,
        required: [true, "Email is required"],
    },
    contactPerson: {
        type: String,
    },
    phone: {
        type: String,
        required: [true, "Phone Number is required"],
    },
    billingAddress: {
        type: String,
        required: [true, "Billing Address is required"],
    },
    shippingAddress: {
        type: String,
        required: [true, "Shipping Address is required"],
    },
    gstNumber: {
        type: String,
    },
    notes: {
        type: String,
    },
},
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Client", clientSchema);