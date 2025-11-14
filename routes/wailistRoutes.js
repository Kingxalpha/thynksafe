const express = require("express");
const { joinWaitlist } = require("../controller/waitlistController");

const router = express.Router();

router.post("/join", joinWaitlist);

module.exports = router;
