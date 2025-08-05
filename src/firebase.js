const admin = require("firebase-admin");
const serviceAcount = require("../serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAcount),
});

const db = admin.firestore();

module.exports = { admin, db };
