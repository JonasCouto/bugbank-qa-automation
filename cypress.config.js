const { defineConfig } = require("cypress");
const fs = require('fs');
const path = require('path');

// Try to read baseUrl from cypress/test-data/baseUrl.json so the URL
// is stored separately from the specs and only used at test runtime.
function readBaseUrlFromFile() {
  try {
    const file = path.join(__dirname, 'cypress', 'test-data', 'baseUrl.json');
    if (fs.existsSync(file)) {
      const content = fs.readFileSync(file, 'utf8');
      const json = JSON.parse(content);
      if (json && typeof json.baseUrl === 'string' && json.baseUrl.trim()) {
        return json.baseUrl.trim();
      }
    }
  } catch (err) {
    // ignore and fall through to default
  }
  return undefined;
}

const fileBaseUrl = readBaseUrlFromFile();

module.exports = defineConfig({
  allowCypressEnv: false,
  e2e: {
    // baseUrl will be used only when Cypress is started (runtime)
    baseUrl: fileBaseUrl || 'https://bugbank.netlify.app/',
    setupNodeEvents(on, config) {
      // implement node event listeners here
      return config;
    },
  },
});
