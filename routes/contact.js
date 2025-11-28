const express = require("express");
const router = express.Router();
const ContactMessage = require("../models/ContactMessage");

router.post("/", async (req, res) => {
  try {
    const msg = await ContactMessage.create(req.body);
    res.json({ status: "success", msg });
  } catch (err) {
    res.json({ status: "error", msg: err.message });
  }
});

module.exports = router;