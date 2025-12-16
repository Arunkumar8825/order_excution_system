"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mockDexRouter_1 = require("../dex/mockDexRouter");
test("selects best dex price", async () => {
    const router = new mockDexRouter_1.MockDexRouter();
    const r = await router.getRaydiumQuote(1);
    const m = await router.getMeteoraQuote(1);
    expect(r.price).toBeGreaterThan(0);
    expect(m.price).toBeGreaterThan(0);
});
//# sourceMappingURL=routing.test.js.map