# Example: design brief produced with the skill

## Context

- **Target:** iOS and iPadOS, SwiftUI
- **Primary task:** Find a saved article and resume reading.
- **Audience/context:** Frequent readers; short phone sessions and longer tablet sessions.
- **Constraints:** Existing content model and brand accent remain unchanged.
- **Evidence classes:** APPLE for platform behavior; HOUSE for product-specific visual choices.

## Structure

- iPhone uses a navigation stack with a stable top-level library destination.
- iPad exposes library groups in a sidebar and the selected collection/article in adjacent content.
- Search remains available in both presentations and preserves the query when opening and returning from an article.
- Reading progress and download status use text/symbol plus color, never color alone.

## State contract

| State | Experience |
| --- | --- |
| Loading | Existing saved items remain usable while sync status updates inline |
| Empty first use | Explains saving and offers “Browse articles” |
| No search results | Keeps query visible and offers filter reset |
| Offline | Shows downloaded items; marks unavailable remote items and explains reconnection |
| Error | Preserves local items and offers a scoped retry |
| Populated | Groups by user-selected sort with stable reading progress |

## Accessibility and adaptation

- System text styles and semantic colors; rows grow and metadata reflows at accessibility sizes.
- Search, row actions, sorting, and reading progress have meaningful labels, values, and state.
- Keyboard shortcuts and pointer affordances are available on iPad.
- Layout is tested at compact and regular widths, largest text, dark mode, increased contrast, VoiceOver, and RTL.

## Motion posture

- New saves update in place with restrained feedback.
- Opening an article uses system navigation behavior.
- Reduce Motion keeps state feedback but removes nonessential spatial movement.

## Verification

- Compile and run on representative phone/tablet sizes.
- Exercise every state with VoiceOver and keyboard/pointer where relevant.
- Confirm search state restoration and no data loss across sync failure.
- Inspect light/dark/increased contrast and large-text screenshots.

This example intentionally avoids fixed colors, device-specific pixel frames, and a decorative glass recipe. Those decisions depend on the actual product and current platform APIs.
