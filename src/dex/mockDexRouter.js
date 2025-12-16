"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MockDexRouter = void 0;
const sleep_1 = require("../utils/sleep");
class MockDexRouter {
    async getRaydiumQuote(amount) {
        await (0, sleep_1.sleep)(200);
        return { dex: "Raydium", price: 100 * (0.98 + Math.random() * 0.04) };
    }
    async getMeteoraQuote(amount) {
        await (0, sleep_1.sleep)(200);
        return { dex: "Meteora", price: 100 * (0.97 + Math.random() * 0.05) };
    }
    async executeSwap(dex) {
        await (0, sleep_1.sleep)(2000 + Math.random() * 1000);
        return {
            txHash: `MOCK_TX_${Math.random().toString(36).slice(2)}`,
            executedPrice: 100
        };
    }
}
exports.MockDexRouter = MockDexRouter;
//# sourceMappingURL=mockDexRouter.js.map