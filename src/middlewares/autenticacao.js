//const { admin } = require("../../app");
const { admin } = require("../firebase");

async function checkAtentication(req, res, next) {
  /* authorization me entrega "Bearer abcdef123456", split tiro "Bearer"
   e o trim tira o space, ficando apenas o "abcdef123456" */
  const token = req.headers.authorization?.split("Bearer")[1]?.trim();
  if (!token) return res.status(401).send("Token não fornecido");

  try {
    const decodedToken = await admin.auth().verifyIdToken(token);
    req.user = decodedToken;
    next();
  } catch (e) {
    res.status(401).send("Token inválido");
  }
}

function checkAdmin(req, res, next) {
  if (req.user?.admin === true) {
    next();
  } else {
    res.status(403).send("Acesso negado!");
  }
}

module.exports = { checkAtentication, checkAdmin };
