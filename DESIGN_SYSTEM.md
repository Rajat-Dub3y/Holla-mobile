# Holla AI Mobile — Design System

## Source of truth

The Stitch export is the primary visual reference. HTML/CSS must not be copied directly into React Native. Screenshots and HTML are references for composition, hierarchy, and content.

## Base visual direction observed across screens

- Warm editorial palette: cream/off-white surfaces, charcoal text, muted olive/sage accents, coral/orange actions, and occasional muted red.
- Rounded cards and controls with frequently soft, moderate radii.
- Editorial serif display typography paired with clean sans-serif interface text and, in some screens, monospace detail labels.
- High-contrast hero/headline treatment with restrained secondary copy.
- Mobile-first spacing and vertically stacked flows.

Exact finalized tokens should be sampled from multiple Stitch screenshots and HTML references rather than inferred from one screen.

## Proposed native tokens (pending visual calibration)

### Colors

| Token | Candidate/intent |
|---|---|
| `background` | warm cream/off-white |
| `surface` | white/near-cream |
| `textPrimary` | near-charcoal |
| `textSecondary` | muted warm gray |
| `accentPrimary` | coral/orange action |
| `accentSecondary` | sage/olive |
| `border` | warm gray |
| `danger` | muted red |

These are implementation candidates, not claimed exact hex values. Final values should be extracted and validated against Stitch exports.

### Typography

- Display/heading: editorial serif, pending project-appropriate mobile font and license.
- Body/UI: clean sans-serif.
- Labels/details: restrained sans-serif or monospace for intentionally technical moments.
- Avoid loading every HTML font dependency; use Expo-compatible fonts and assets.

### Spacing

Use a 4px/8px-based scale (for example 4, 8, 12, 16, 20, 24, 32). Route-level and component-level rhythm should remain consistent.

### Radii

- Small controls/chips: 8–12
- Cards/buttons: 14–20
- Sheets/pills: 24 or full where appropriate

Exact radii will be standardized only after representative screens are sampled.

## Native components to establish

- `AppText`
- `AppButton`
- `IconButton`
- `Card`
- `TextField`
- `Chip/Segment`
- `Screen`
- `SafeScreen`
- `LoadingState`
- `EmptyState`
- `ErrorState`
- `BottomSheet` (native/modal implementation)

Components should accept theme tokens and avoid screen-specific styling leaks.

## Interaction/accessibility

- Minimum practical touch targets (generally 44px).
- Visible pressed/disabled/loading states.
- Dynamic text support and text wrapping.
- Accessible labels for icon-only controls.
- Respect reduced motion where animations are used.
- Avoid relying on color alone for state.

## Responsive behavior

Use safe-area-aware layouts, flex/grid alternatives, keyboard avoidance, and scroll containers where content can exceed viewport height. Test narrow and large phones and tablets where relevant.

