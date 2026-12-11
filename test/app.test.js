
const test = require("node:test");
const assert = require("node:assert/strict");
const server = require("../src/app");

test("La aplicación debe responder correctamente con Hola Mundo", async () => {

    await new Promise((resolve) => {
        server.listen(0, resolve);
    });

    const port = server.address().port;

    try {
        const response = await fetch(`http://localhost:${port}`);
        const contenido = await response.text();

        assert.equal(response.status, 200);

        assert.match(contenido, /¡Hola Mundo!/);

        console.log("Prueba completada correctamente.");

    } finally {
        await new Promise((resolve, reject) => {
            server.close((error) => {
                if (error) reject(error);
                else resolve();
            });
        });
    }
});
