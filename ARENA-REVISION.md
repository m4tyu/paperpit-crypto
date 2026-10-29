# Paper Arena revision

## Scope and sources

Phase A moves existing nodes into market details → collapsible Chart Tutor → suggested plan → paper planner. The coin selector and chart are visible first. The chart window, EMA/support/resistance/plan layers, candle readout, tutor topics, export and manual ChatGPT prompt remain available. Account/time/reminder are retained in an Arena disclosure below the planner so they do not push prices below the fold. Other pages retain their header.

Suggestions come from `analysis-engine.js`: closed hourly EMA alignment, support/resistance and ATR. `arena-model.js` creates a read-only `{brief, explanation}` view from the existing scenario numbers. No LLM call, new provider or paid service. Breakout prefill remains locked until the existing level rule allows it; explanations remain readable at Level 0. The existing prefill action is reused.

Phase B moves the existing active mission panel to `#missions`. The same `openTrades(state.trades, E.OPEN)` selector feeds the list and bubble. The old renderer only displayed the first record; it now renders each qualifying record with actions bound to its ID. Periodic reconciliation checks each trackable record. One-open-position enforcement is unchanged. `uncertain` counts because it still requires settlement and blocks a new position.

The bubble is fixed, not draggable. Its default is above the mobile bottom navigation, with a collision check that chooses an empty corner beside page controls. It temporarily suppresses its focus target under a modal and suppresses itself if no collision-free slot fits. Additional page exclusions and dimensions live in `tradingRules.config.js`. It never creates a duplicate trade list. It updates on render/mutation, cross-tab storage/cloud restore, route changes and reconciliation.

## Saved data and conflicts

No saved-state shape or schema version changes; no migration is needed. All existing IDs, ledger events, monetary fields, balances, EXP, HP, lessons and language preference remain intact. The only new saved UI setting is disclosure open/closed state in sessionStorage. Both Tagalog and English copy remain in `app-copy.js`.

Existing conflict: `beginner-ux.js` had placed the planner first and hidden all suggestions at Level 0; the new layout runs after it, moves existing nodes and overrides that display rule while retaining disabled order buttons. `risk-review.js` now disables only prefill buttons, so explanation controls remain usable. Old confirmation scroll targets now navigate to the moved mission panel. Existing walkthrough targets still point to the same planner/concept/risk nodes.

Existing active positions have no arbitrary manual market-close action. This task retains unfilled cancellation, TP/SL reconciliation and conservative settlement for uncertain records. No new execution behavior was added.

## Automated checks

`npm run build` runs existing market analysis, cloud, learning, safety, language and training tests, plus arena tests for exact open statuses, visibility across routes/config overrides, real engine TP/SL count transitions, uncertain settlement/unfilled cancellation, numeric source fidelity in both languages, and planner safety requirements. Browser scripts are syntax checked and the existing cloud bundle is rebuilt.

## Manual QA checklist

Observed this run: 360px Arena order and visible chart/prices, no horizontal overflow (345px document within 360px viewport), tutor expansion/session restore, readable explanation with disabled Level 0 breakout prefill, old uncertain record retained, bubble 1 → missions → hidden, and a new isolated guest paper position opened only after fresh risk consent. Corrected bottom-nav collision using its actual `.mobile-dock` bounds. The native `confirm()` used by conservative settlement stalled the browser automation; its final manual action remains unverified. The engine settlement/count transition is covered by a deterministic unit test. No production paper trade was opened or settled.

- At 360px and desktop: prices and chart first; exact four-section order; no horizontal page/chart overflow.
- Toggle Tutor using tap and keyboard; reload and check session memory; verify all chart layers/topics and manual AI/export controls remain in its body.
- Expand/collapse a suggestion explanation, refresh data and check expansion stays open for that direction. Level 0 can read but cannot prefill locked breakout orders.
- Prepare Long/Short, confirm required SL, leverage cap and cost-inclusive risk; check liquidation estimate and separate consent review. Cancel review without opening a trade.
- In an isolated local guest save: open a paper trade, navigate away and verify badge 1; tap to missions, verify matching card and hidden bubble; settle/cancel through existing controls and check zero removes the bubble. TP/SL transitions also have deterministic engine coverage.
- Scroll the planner at 360px: bubble does not cover Long/Short, fields, Confirm or bottom nav; dialogs cover/suppress it.
- Returning old save: original trade IDs/events and balance/EXP/HP retained; uncertain records remain available for settlement. Switch languages and check layout, mission route and draft retention.
- Reload each route; no browser errors. Signed-in cloud mutation is covered by existing merge tests; no credentials are used in local guest QA.
