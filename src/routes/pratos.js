const express = require("express");
const router = express.Router();
const { db } = require("../firebase");

//Get dos pratos no banco firebase
router.get("/", async (req, res) => {
  try {
    const snapshot = await db.collection("pratos").get();
    const pratos = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    res.json(pratos);
  } catch (e) {
    res.status(500).send(error.message);
  }
});

module.exports = router;
