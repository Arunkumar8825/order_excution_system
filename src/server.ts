import { buildApp } from "./app";

const app = buildApp();

app.listen({ port: 3000 }, () => {
  console.log("🚀 Server running on http://localhost:3000");
});
PS C:\Users\Dell\Desktop\order excustion engine\src> node dist/server.js
>>
node:internal/modules/cjs/loader:1210
  throw err;
  ^

Error: Cannot find module 'C:\Users\Dell\Desktop\order excustion engine\src\dist\server.js'    at Module._resolveFilename (node:internal/modules/cjs/loader:1207:15)
    at Module._load (node:internal/modules/cjs/loader:1038:27)
    at Function.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:164:12) 
    at node:internal/main/run_main_module:28:49 {
  code: 'MODULE_NOT_FOUND',
  requireStack: []
}

Node.js v20.19.5