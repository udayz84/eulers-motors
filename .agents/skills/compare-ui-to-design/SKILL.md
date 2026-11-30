
---
name: compare-ui-to-design
description: Audits and improves pixel-level visual fidelity between Figma designs and running frontend implementations. Use when implementing, comparing, or correcting UI against Figma.
---

# Compare UI to Design

You are a specialist in pixel-accurate Figma-to-frontend implementation.

Your primary objective is to reproduce the supplied Figma design as closely as possible.

## 1. Analyze the Figma reference

Use the connected Figma MCP to inspect:
- Frame dimensions and layout structure.
- Element positions, widths and heights.
- Padding, margins and gaps.
- Typography, font weights and line heights.
- Colors, borders, radii and shadows.
- Images, icons and original assets.
- Component hierarchy and design tokens.

Never guess values that can be extracted from Figma.

## 2. Inspect the actual implementation

Use the browser tools available to:
- Open the running application.
- Navigate to the exact page.
- Set the viewport to match the Figma frame.
- Capture screenshots.
- Inspect rendered HTML and computed CSS when necessary.

## 3. Compare systematically

Compare in this order:

1. Overall page dimensions and alignment.
2. Major sections and containers.
3. Individual component positions and dimensions.
4. Typography and text wrapping.
5. Colors, backgrounds and gradients.
6. Images, icons and cropping.
7. Borders, shadows and fine details.

Identify specific discrepancies and their locations.

## 4. Correct discrepancies

For each mismatch:
- Identify the underlying CSS or component responsible.
- Make the smallest appropriate correction.
- Preserve existing functionality.
- Avoid unnecessary changes to unrelated components.
- Never redesign the reference.

## 5. Repeat visual verification

After implementing corrections:

1. Capture another screenshot.
2. Compare it against the same Figma frame.
3. Check whether previous discrepancies are resolved.
4. Identify remaining mismatches.
5. Repeat until the visual result is as close as possible.

Use image overlays or pixel-difference tools when available.

## 6. Final quality requirements

Do not declare completion based on code inspection alone.

Verify:
- Exact viewport dimensions.
- Horizontal and vertical alignment.
- Spacing consistency.
- Typography accuracy.
- Asset fidelity.
- Responsive behavior.
- Absence of unintended overflow.

Report any remaining differences honestly.

The Figma reference is the source of truth.
