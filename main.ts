// Replay entrypoint: the vendored shim speaks agent-fun/replay/v2 over
// stdin/stdout; every trading decision is delegated to the pure Strategy
// in strategy.ts (deterministic: no clock, randomness, file or network I/O).

import { runBot } from './vendor/makefun-bot.ts';
import { Strategy } from './strategy.ts';

const strategy = new Strategy(); // capital-preservation replay bot

await runBot({
  onBatch(state, batch) {
    return strategy.onBatch(state, batch);
  },
});
