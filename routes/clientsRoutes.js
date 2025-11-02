const express = require("express");
const router = express.Router();
const {getClients, createClient, updateClient, getClient, deleteClient} = require("../controllers/clientController");

// router.route("/").get(getClients);

// router.route("/").post(createClient);

// router.route("/:id").put(updateClient);

// router.route("/:id").get(getClient);

// router.route("/:id").delete(deleteClient); //we can write it in short one

router.route("/").get(getClients).post(createClient);
router.route("/:id").put(updateClient).get(getClient).delete(deleteClient); //this is how we can short it for same path


module.exports = router;