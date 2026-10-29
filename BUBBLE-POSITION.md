# Stable, user-controlled open-trades bubble

## Root cause and scope

The bubble was already a direct `document.body` child with `position: fixed`. Neither body nor html has a transform/filter/perspective containing block. It was not remounted by tab routing. The movement came from `positionMissionBubble()`: its collision search ran on scroll, focus, hash changes, render updates, and disclosure mutations, selecting a different free slot based on current page controls.

That function and its scroll/focus listeners are removed. `mission-ui.js` still owns the same mission view, body-mounted anchor, count selector, aria-label and visibility rules. Its count/visibility renderer never paints a position. The new `bubble-drag.js` store lives outside all pages and is initialized once. There is no scroll listener, hide-on-scroll, page-geometry collision search, or remount on hash change.

## Position and persistence

- Fixed viewport coordinates; a sibling measuring element uses `100svh` (with `100vh` fallback) and safe-area env insets. This prevents address-bar expansion from proportionally recentering the bubble. `visualViewport.resize` and window resize only clamp a point when its bounds require it.
- Default: right edge, below the reserved header area and above the mobile bottom-navigation/safe area. Size, margins, header/nav allowance, threshold, keyboard step, drag feedback and snap duration are in `tradingRules.config.js`.
- Pointer capture supports mouse/touch. Movement exceeding 8px becomes drag; a smaller movement stays a tap. `touch-action: none` is limited to the bubble. Drag cancels native link dragging, preserves page scroll, and suppresses the post-drag click. Pointer cancellation restores the pre-drag point without writing storage.
- Release snaps to the nearest edge with a short transition. Tab switches and ordinary renders have no position transition. Reduced motion disables the snap animation and scale feedback.
- Stored shape: `{version: 1, edge: 'left'|'right', ratio: y / stableViewportHeight}` under `bubblePosition` in the existing `bantay-ux-v1` preference record. Only a completed drag, keyboard movement or explicit Reset writes it. Existing language/welcome settings are merged and retained.
- A reload reconstructs the point using the saved ratio. While the page remains open, a keyboard/orientation resize clamps the current pixel position only; growing the viewport does not recenter it. Temporary clamps do not overwrite the user's saved ratio.
- **Persistence is local only**, including when signed in. Position is an ergonomic per-device preference; cloud trading records and their schema are untouched. Storage failure leaves an in-memory session position and an honest Settings status. Older saves with no position use the default without migration.

Forms and learning cards reserve an edge rail on the user-selected side so Long/Short, form inputs and Confirm remain clear. The market/chart retains its full width. Mobile navigation and header are protected by clamp bounds. On desktop, a left-side rail protects sidebar links. A user-selected position may overlap non-form content such as a chart; there is deliberately no automatic collision movement.

## Accessibility

Tap and Enter/Space open the existing mission route. Arrow Left/Right select an edge; Arrow Up/Down move vertically. Keyboard changes save on key release/blur. Save & settings includes Reset bubble position, help and save status. The existing open-trade aria-label and count are unchanged, as are the zero-open and mission-tab visibility rules. Existing modal suppression remains; closing a modal restores visibility at the same point.

## Files

- `dist/mission-ui.js`: retain mission logic; remove automatic positioning and initialize the shared controller.
- `dist/bubble-position.js`: pure clamp/snap/threshold/ratio/storage helpers.
- `dist/bubble-drag.js`: pointer/keyboard interactions, in-memory store, safe viewport bounds and Settings reset.
- `dist/tradingRules.config.js`: numeric interaction policy.
- `dist/app-copy.js`: Tagalog/English help, reset and save status.
- `dist/arena-layout.css`: fixed positioning, drag/snap feedback, safe-area measurement, reduced motion and form clearance.
- `dist/index.html`: load the two modules; enable viewport safe-area support.
- `bubble-position.test.cjs`, `run-tests.cjs`: add pure behavior coverage to the existing runner.
- `ARENA-REVISION.md`: update the older bubble description.

No trade, EXP, HP, lesson, quote, entry, exit or cloud-save logic changed.

## Verification and observed evidence

`npm run build` passes 96 tests, including clamp/snap, the exact drag threshold, safe-area/header/dock bounds, old and malformed preferences, save/load/reset, storage failures, ratio restoration, clamp-only resizing and unchanged visibility/count rules.

Browser QA used an isolated synthetic uncertain mission at local port 4177. At **360×800**, drag from right to left did not navigate. The settled bubble was **x=12, y=322**. Scrolling and switching through Home, Beginner, Arena, Journal, Discipline, Replay, Skill tree, Research and Settings retained exactly those coordinates. Only one bubble remained mounted. Reload restored the same point. Arrow Right then Arrow Up saved **x=277, y=302**, restored after reload. Tap, Enter and Space navigated to missions and hid the bubble. Reset restored **x=277, y=656**. Scrolling the planner with a focused thesis input showed no overlap with form inputs/buttons or the bottom nav and no horizontal overflow. A keyboard-size simulation clamped y=656 down to y≈206.4, then retained that y when restored to full height. Landscape **800×360** stayed inside viewport/nav bounds with no horizontal overflow. Browser console was clean; root ancestor computed transform/filter/perspective were all `none`.

The existing repository has no component/E2E test framework; no new dependency was added. Real UI checks used the available browser automation. **Actual iOS Safari/Android Chrome hardware and their software keyboards/browser bars were not available**, so those platform-specific checks remain manual; viewport simulations are not claimed as device verification.

## Manual device checklist

1. iOS Safari and Android Chrome, portrait around 360px: with an open paper mission, note the bubble position; scroll slowly and quickly while browser bars expand/collapse. It should stay still unless a reduced visible viewport requires clamping.
2. Drag to both edges and several heights. Release, scroll, switch all tabs and refresh. Tap opens missions; drag does not. Confirm it hides in missions and reappears at the stored point on return.
3. In the Arena planner, scroll Long/Short, inputs and Confirm alongside the bubble. They should stay clear of its edge rail and the bottom nav. The chart remains full width.
4. Rotate to landscape and back. Open/close the software keyboard on a form field. The bubble should only clamp if needed and must not jump back to the middle when space grows.
5. Enable Reduce Motion. Dragging/snap should have no scale/position animation. Test keyboard Enter/Space/arrows when available, and Settings Reset.
6. Close/cancel the final paper mission through existing controls: badge disappears at zero. Reopen a mission: count/visibility follow the existing ledger. Check an old save without `bubblePosition`; trading progress should remain intact.
