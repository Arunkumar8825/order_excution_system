import { sleep } from "../utils/sleep";

export class MockDexRouter {
  async getRaydiumQuote(amount: number) {
    await sleep(200);
    return { dex: "Raydium", price: 100 * (0.98 + Math.random() * 0.04) };
  }

  async getMeteoraQuote(amount: number) {
    await sleep(200);
    return { dex: "Meteora", price: 100 * (0.97 + Math.random() * 0.05) };
  }

  async executeSwap(dex: string) {
    await sleep(2000 + Math.random() * 1000);
    return {
      txHash: `MOCK_TX_${Math.random().toString(36).slice(2)}`,
      executedPrice: 100
    };
  }
}
