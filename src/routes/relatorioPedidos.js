const express = require("express");
const router = express.Router();
const { db } = require("../firebase");
const {
  checkAtentication,
  checkAdmin,
} = require("../middlewares/autenticacao");

//Get relatorio de vendas - apenas admin
router.get("/vendas", checkAtentication, checkAdmin, async (req, res) => {
  try {
    const snapshot = await db.collection("pratos").get();
    const vendas = {};

    snapshot.forEach((doc) => {
      const pedido = doc.data();
      pedido.itens.forEach((item) => {
        if (!vendas[item.pratoId]) {
          vendas[item.pratoId] = 0;
        }
        vendas[item.pratoId] += item.quantidade;
      });
    });

    res.json(vendas);
  } catch (e) {
    res.status(500).send(error.message);
  }
});

module.exports = router;
