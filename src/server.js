"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./app");
const app = (0, app_1.buildApp)();
app.listen({ port: 3000 }, () => {
    console.log("🚀 Server running on http://localhost:3000");
});
//# sourceMappingURL=server.js.map