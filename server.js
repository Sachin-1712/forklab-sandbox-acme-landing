const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
  console.log(`\x1b[32m[ForkLab Sandbox]\x1b[0m Acme LaunchPad is running at http://localhost:${PORT}`);
  console.log(`\x1b[33m[Mode]\x1b[0m Static Frontend Variant Sandbox`);
});
