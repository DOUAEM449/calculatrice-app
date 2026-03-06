const app = require('./index');
const PORT = 3000;

const server = app.listen(PORT, () => {
    console.log(`Serveur en marche sur le port ${PORT}`);
});

module.exports = server;