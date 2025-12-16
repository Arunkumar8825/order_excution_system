## Order Type Choice
We implemented Market Orders because they best demonstrate real-time routing,
immediate execution, and DEX price comparison without waiting conditions.

## Extending to Other Orders
Limit orders can reuse the same engine by adding a price watcher before queueing.
Sniper orders extend the routing layer with token-launch event listeners.
