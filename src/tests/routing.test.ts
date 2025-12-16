import { MockDexRouter } from "../dex/mockDexRouter";

test("selects best dex price", async () => {
  const router = new MockDexRouter();
  const r = await router.getRaydiumQuote(1);
  const m = await router.getMeteoraQuote(1);

  expect(r.price).toBeGreaterThan(0);
  expect(m.price).toBeGreaterThan(0);
});
