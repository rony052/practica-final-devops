
const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8"
    });

    res.end(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Hola Mundo DevOps</title>
        </head>
        <body style="font-family: Arial; text-align: center; margin-top: 100px;">
            <h1>¡Hola Mundo!</h1>
            <h2>Mi primera aplicación CI/CD con GitHub Actions</h2>
            <p>Proyecto final de DevOps.</p>
        </body>
        </html>
    `);
});

if (require.main === module) {
    server.listen(PORT, "0.0.0.0", () => {
        console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
    });
}

module.exports = server;
