# Manual paper close

Active filled positions now have **Close paper trade now** in Live Training Mission. Closing is full-position only. It remains available regardless of account level, current HP, session time, or entry cooldown; missing/stale evidence can prevent a safe simulated execution. Unfilled orders retain Cancel. Uncertain outcomes retain conservative settlement rather than inventing a profitable manual exit.

## Execution and confirmation

The client fetches closed minute/hour candles and advances the original trade before requesting a fresh Kraken spot bid/ask. Long exits use bid, Short exits use ask. The engine requires continuous history through the quote's current minute, validates a forming candle, and rejects a manual exit if the current candle/reference has already touched either original TP/SL. This avoids choosing a favorable manual outcome after an unresolved prior exit. Fully closed candles continue to use the existing TP/SL logic. No exchange order is sent.

The in-app dialog shows exit reference, net P&L including the original round-trip cost allowance, actual HP impact and eligible EXP. An explicit reason, short note and fresh acceptance are required. Quotes expire under the existing review interval and at a minute boundary; Refresh obtains new evidence and clears consent. Confirm revalidates the current trade and quote, so concurrent tracker closures and duplicate clicks cannot execute another exit. Cancel does not close the position. The original entry, SL/TP, sizing, leverage, risk and costs are unchanged.

## Rewards and loss

All new numeric policy is in `tradingRules.config.js` under `manualClose`:

- No automatic closed-plan EXP and no TP-hit EXP on a manual close.
- After a 60-second hold, a profitable manual close earns `floor(25 × min(1, net P&L / planned net TP reward))` EXP. Reason selection does not change the amount. A net loss or flat result earns no close EXP.
- Existing journal-review EXP (15) is available after the minimum hold. Under-60-second manual closes can still execute but earn neither close nor review EXP.
- Actual net loss determines HP damage through the existing formula; profits do not heal HP. Existing 72-hour recovery and post-loss cooldown apply. No existing EXP is subtracted for cutting a loss early.

## Compatibility and validation

The additive `outcome: 'manual'` plus optional immutable `manualExit` record stores version, acceptance, reason/note, quote and forming-candle evidence. Old saves need no rewrite or database migration. Their balance, HP, EXP and outcomes are preserved. The validator checks quote freshness, side, costs, history/candle bounds and computed exit/P&L. Cloud transitions reject changing locked plans, replacing uncertain outcomes, modifying fill, editing the manual-close evidence after closure, or reopening terminal records. This remains a personal client-simulated training ledger, not an independently verified exchange execution record.

Journal rendering distinguishes quote exits from candle-based TP/SL results and shows the actual manual EXP and HP values. Both English and Tagalog content are in `app-copy.js`. The open-trade list and bubble continue to derive from the same ledger statuses.

## Verification

`npm run build` includes manual-close tests for Long bid / Short ask, fees, profit/loss/early-hold rewards, reason independence, HP/cooldown/recovery, invalid/stale quotes, TP/SL conflict rejection, mandatory consent, idempotency, cloud merge/immutability and legacy preservation.

Local browser QA used an isolated synthetic SOL position on port 4176. Preview → Cancel retained ACTIVE. A fresh preview → reason/note → consent → Confirm produced CLOSED, removed the open-trade bubble, and recorded the reason in the journal. No production position was manually closed. Signed-in cloud close is validated by automated transition/merge tests; no account credentials were used during local QA.
