export declare class MockDexRouter {
    getRaydiumQuote(amount: number): Promise<{
        dex: string;
        price: number;
    }>;
    getMeteoraQuote(amount: number): Promise<{
        dex: string;
        price: number;
    }>;
    executeSwap(dex: string): Promise<{
        txHash: string;
        executedPrice: number;
    }>;
}
//# sourceMappingURL=mockDexRouter.d.ts.map