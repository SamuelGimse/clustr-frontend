# Clustr Market Dark Glass Design

Dark glass gives Clustr Market a quiet, focused workspace for news, prices, and market connections. Its character comes from restrained surfaces, clear hierarchy, generous alignment, and fewer visible boundaries. Color supports that structure.

Use this guide when adding or changing a screen. The goal is to preserve the clean app we have built as its data and functionality grow.

## Design principles

- **Content leads.** Headlines, prices, impact scores, and relationships should attract attention before the interface around them.
- **One surface for one task.** Related information belongs together. Use internal spacing and headings before adding another box.
- **Lines have a purpose.** A border marks a boundary, selection, or interaction. It should never become background decoration.
- **Depth stays subtle.** Dark translucent fills, a fine edge, and a small highlight establish glass without making every element shine.
- **Detail appears when needed.** Keep the first view easy to scan; expose analysis through tabs, selection, disclosure, or edit mode.

## Surface hierarchy

The page is a continuous dark canvas. Navigation and major workspaces sit above it. Rows, charts, and supporting metrics usually share their parent surface.

| Layer | Treatment | Typical use |
| --- | --- | --- |
| Page | Quiet dark background | Main canvas and space between sections |
| Workspace | Restrained glass fill, rounded edge | Dashboard card, News desk, stock workspace |
| Internal content | Flat or lightly tinted, minimal outlines | Metrics, article rows, chart readouts |
| Floating controls | Stronger separation and readable backing | Bottom pill, menus, dialogs |

Avoid repeated frames around a workspace, its sections, each row, and every value. A news list can use one enclosing surface with light row separators. A chart needs room and labels more than an extra frame.

Glass and Minimal are separate appearance options in the app. Dark glass retains subtle depth and selected container boundaries; the Minimal option removes more fills, shadows, and borders. Keep the same restrained grouping across both.

## Dark glass palette

These values come from the current Apple theme in dark mode. Use the shared theme variables in components rather than copying literal colors.

| Role | Current value | Shared variable |
| --- | --- | --- |
| Canvas | `#171719` | `--bg` |
| Panel | `rgba(28, 28, 30, .82)` | `--panel` |
| Raised panel | `rgba(44, 44, 46, .78)` | `--panel-2` |
| Primary text | `#f5f5f7` | `--text` |
| Secondary text | `#98989d` | `--text-meta` |
| Primary accent | `#e5e5e7` | `--accent` |
| Positive | `#30d158` | `--up` |
| Negative | `#ff453a` | `--down` |

Use muted white and gray for most interface elements. Reserve green and red for meaningful directional data, with a sign or label so meaning survives without color. Network node colors identify entity types and should remain consistent with their legend.

Transparency must preserve legibility. Menus must hide the text underneath them. The View popover composites its panel over the page color:

```css
background: linear-gradient(var(--panel), var(--panel)), var(--bg);
```

Blur supports the material where appropriate; it cannot compensate for an unreadable backing or a misplaced overlay.

## Lines and boxes

Use a single subtle border where a container needs separation. Prefer a short divider between repeated rows to separate full cards. Leave supporting labels, inline values, and related charts unboxed when their grouping is already clear.

Keep outer corners consistent within a screen. Large workspaces can be softer than small controls. Use pill shapes for compact navigation and segmented choices, not as the default shape for all content.

Selected states should be obvious through a restrained fill, text contrast, or accent. Avoid combining a heavy outline, glow, shadow, and bright fill on the same selection.

## Layout and spacing

Align titles, labels, values, and chart edges to shared columns. Use a small repeated spacing scale instead of arbitrary gaps. As a working convention, use 4, 8, 12, 16, and 24 pixels, adjusted to existing component rules.

Dense financial information should be compact enough to compare and spacious enough to read. Reduce repeated labels and unnecessary containers before shrinking type. Keep empty and unavailable states explicit; missing data is never a zero.

In Advanced Overview, combine the selected stock's network, price, impact, and related news into one coherent workspace. Cards can occupy a third, half, or full row, with custom resizing available in edit mode. Hide editing controls during normal reading. Finishing editing saves the arrangement locally in the browser.

## Typography and data

Use the theme's system font stack and a clear hierarchy: page title, section title, primary value, body text, then supporting metadata. A few weights and sizes are enough.

Make the headline or key value prominent. Keep timestamps, source names, units, and explanatory text quieter, while remaining readable. Use tabular numerals for comparable numeric columns. State the difference between price movement and linked news impact with separate labels and units.

Charts should answer a specific question. Keep axes and grid lines light, label units and time ranges, and make the data series stronger than the chart furniture. Give small charts enough space to remain useful.

## Navigation and interaction

Keep primary navigation predictable. On mobile, the bottom pill provides compact navigation and report controls. Simple and Advanced options belong in the View menu where available, rather than competing with the content for another toolbar row.

Use tabs to switch between related detail panels while keeping the surrounding context. Hover can clarify an action, but touch and keyboard users must have an equivalent path. Preserve visible focus and comfortably sized touch targets, generally at least 44 pixels.

Network motion should remain gentle enough to select a node reliably. Pause or stabilize movement during direct interaction. Dragging, fullscreen, selection, and exit controls must remain usable without the graph being obscured.

## Mobile rules

- Stack major workspaces in a clear reading order.
- Keep country search and its list in normal document flow above the globe. They must scroll away rather than stick over it.
- Contain wide tables and chart matrices inside their own horizontal scrollers.
- Wrap long headlines and company names; keep buttons separate from prices.
- Keep floating menus within the viewport, with internal scrolling on short screens.
- Give fullscreen graphs a usable minimum height; let surrounding controls scroll when necessary.
- Respect safe areas and leave enough bottom space to reach content behind the navigation pill.

Check both the initial screen and scrolled states. A layout that fits horizontally can still contain an overlapping sticky element.

## Review before shipping

Ask whether every visible box and line earns its place. Confirm that the most important information is immediately clear and related content feels like one workspace.

Check long text, missing data, light and dark themes, open menus, scrolling, fullscreen, and locked versus editing layouts. Test narrow widths such as 320 and 390 pixels, including short viewports. Use real device checks when available, especially for Safari safe areas and sticky positioning.

## Implementation references

- [Theme tokens and shared surfaces](../../styles.css)
- [Selected content layouts](../../simple-selected.css)
- [Mobile controls and layout rules](../../mobile.css)
- [Advanced Overview layout and persistence](../../dashboard/workspace.js)
- [Network workspace](../../connections/connections.css)
- [Globe layout](../../world.css)

Update shared styles first when a rule applies across screens. Keep view-specific exceptions narrow so a desktop treatment cannot silently override the mobile layout.
