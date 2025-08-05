const express = require("express");
const router = express.Router();
const { db } = require("../firebase");

// Post dos pedidos - cria novo pedido
router.post("/", async (req, res) => {
  try {
    // Obter e incrementar o número do pedido
    const contadorRef = db.collection("config").doc("controlePedidos");
    const contadorSnap = await contadorRef.get();

    let numeroAtual = 1;
    if (contadorSnap.exists) {
      const data = contadorSnap.data();
      numeroAtual = data.numeroAtual + 1;
    }

    // Atualizar o contador no Firestore
    await contadorRef.set({ numeroAtual });

    // Criar o documento do pedido com esse número
    const docRef = db.collection("pedidos").doc();

    // Verifica se o campo pedido foi enviado corretamente
    if (!Array.isArray(req.body.pedido)) {
      return res
        .status(400)
        .json({ error: "Formato inváçido: esperado 'pedido' como array" });
    }

    //Cria o objeto que será salvo no Firestore
    const pedido = {
      itens: req.body.pedido.map((p) => ({
        nome: p.nome,
        quantidade: p.quantidade,
        imagem: p.imagem || null,
      })),
      status: "pendente",
      numeroPedido: numeroAtual,
      timestamp: new Date(),
    };

    await docRef.set(pedido);

    // Prepara dados para relatorioPedidos
    const relatorio = req.body.pedido.map((item) => ({
      nome: item.nome,
      quantidade: item.quantidade,
      preco: item.preco,
      timestamp: new Date(),
      pedidoId: docRef.id,
    }));

    // Salva o relatorio em batch
    const batch = db.batch();
    relatorio.forEach((item) => {
      const ref = db.collection("relatorioPedidos").doc();
      batch.set(ref, item);
    });

    await batch.commit();

    res.status(201).json({ id: docRef.id, numeroPedido: numeroAtual });
  } catch (e) {
    console.error("Erro ao salvar pedido:", e.message);
    res.status(500).send(e.message);
    return res.status(500).json({ error: e.message });
  }
});

// Faz a leitura dos dados
router.get("/", async (req, res) => {
  try {
    const snapshot = await db.collection("pratos").get();
    const pratos = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    res.json(pratos);
  } catch (e) {
    res.status(500).send(e.message);
    return res.status(500).json({ error: e.message });
  }
});

// Patch do id pedidos - para atualizar status do pedido
router.patch("/:id", async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    await db.collection("pedidos").doc(id).update({ status });
    res.send("Status atualizado");
  } catch (e) {
    res.status(500).send(e.message);
    return res.status(500).json({ error: e.message });
  }
});

module.exports = router;
