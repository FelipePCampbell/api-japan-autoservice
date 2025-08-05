const express = require("express"); // framework para middlewares e rotas
const cors = require("cors"); // permitir chamadas da aplicação web e android
const helmet = require("helmet"); // segurança http
const morgan = require("morgan"); // login de requisição
require("dotenv").config(); // carrega variaveis de ambiente

const { admin, db } = require("./src/firebase");
/*
const admin = require("firebase-admin");
const serviceAcount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAcount),
});

const db = admin.firestore();
*/
const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

//import das rotas
const pratosRoute = require("./src/routes/pratos");
const pedidosRoute = require("./src/routes/pedidos");
const relatorioRoute = require("./src/routes/relatorioPedidos");

app.use("/pratos", pratosRoute);
app.use("/pedidos", pedidosRoute);
app.use("/relatorio", relatorioRoute);

module.exports = { app, db, admin };
