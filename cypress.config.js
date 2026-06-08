const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000', // Nova URL padrão rodando via Node
    supportFile: false,
    setupNodeEvents(on, config) {
      // implemente node event listeners aqui se necessário
    },
  },
});