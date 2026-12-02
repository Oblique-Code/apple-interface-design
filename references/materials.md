# Materials and Liquid Glass

Use material to clarify layers and control context. Do not use “glass” as a synonym for Apple design.

## What Apple currently says

APPLE, paraphrased from the current Materials page:

- Apple platforms provide Liquid Glass for a floating functional layer of controls and navigation, plus standard materials for differentiation inside the content layer.
- Keep Liquid Glass out of ordinary content surfaces. A transient interactive part of a content control can be an exception when the system supplies the behavior.
- Prefer standard framework components; they receive platform appearance, behavior, and accessibility adaptation automatically.
- Apply custom Liquid Glass sparingly to important functional elements.
- Regular and clear variants serve different contexts. Regular prioritizes foreground legibility; clear is for controls over visually rich media where showing the media is important.
- Material appearance can change with system and accessibility settings. Choose by semantic purpose, not by the color of one screenshot.
- Standard materials remain useful; the introduction of Liquid Glass does not turn every blur into Liquid Glass.

Primary source: <https://developer.apple.com/design/human-interface-guidelines/materials>

## Decision sequence

Before adding a material, answer in order:

1. **What layer is this?** Content, persistent navigation/control, transient control, or modal presentation?
2. **Does overlap preserve context?** If nothing meaningful is behind the surface, translucency may add cost without information.
3. **Can a standard component render it?** Prefer the platform implementation.
4. **What backgrounds can pass beneath it?** Test bright, dark, detailed, moving, and high-contrast content.
5. **What happens under accessibility settings?** Reduced transparency, increased contrast, reduced motion, and user-selected appearance must stay legible.
6. **What is the fallback?** The interface needs an opaque or standard-material path.
7. **Does it perform?** Profile scroll and animation on target hardware.

## Native Apple implementation posture

- Use standard navigation, toolbar, sidebar, tab, sheet, popover, alert, and button APIs before custom drawing.
- Do not recreate a material from sampled blur, opacity, border, and shadow values when the system API is available.
- Remove custom backgrounds or overlays that block system-provided material behavior only after checking deployment targets and fallback behavior.
- Use semantic foreground styles so labels and symbols adapt with the material.
- Verify exact APIs and availability in current developer documentation; HIG prose is design intent, not an API contract.

Relevant developer overview:
<https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass>

## Web and cross-platform approximation

`backdrop-filter` plus a translucent fill is a **web approximation**, not native Liquid Glass. It does not reproduce the system’s optical response, shape behavior, adaptation, rendering pipeline, or accessibility integration.

Use this minimum contract:

```css
.surface {
  background: var(--material-fallback);
  border: 1px solid var(--separator);
}

@supports (backdrop-filter: blur(1px)) {
  .surface[data-overlap="true"] {
    background: var(--material-translucent);
    backdrop-filter: blur(var(--material-blur)) saturate(var(--material-saturation));
  }
}

@media (prefers-reduced-transparency: reduce) {
  .surface {
    background: var(--material-fallback);
    backdrop-filter: none;
  }
}
```

Notes:

- `prefers-reduced-transparency` is not available in every browser; the opaque base style is the real fallback.
- Do not put essential text over uncontrolled media without a tested scrim/contrast strategy.
- Avoid animating large blur surfaces. If a transition needs material change, prefer transform/opacity and measure.
- Do not stack multiple translucent surfaces unless each layer communicates necessary hierarchy and remains readable.
- Keep content surfaces opaque by default. A content card does not become more “Apple” when blurred.

All numeric web tokens are HOUSE defaults, not Apple values.

## Regular versus clear decision

Use **regular/system default** when:

- foreground text is substantial;
- backgrounds vary or may be detailed;
- the component is an alert, sidebar, popover, or other reading surface;
- legibility is more important than revealing media.

Consider **clear/high-transparency** only when:

- the component floats over photography or video;
- seeing the media is part of the experience;
- foreground content is compact;
- a tested dimming strategy protects contrast;
- accessibility alternatives remain strong.

Verify the current official guidance before quoting a dimming percentage or variant API.

## Review checklist

- [ ] Material is attached to a real layer or overlap relationship.
- [ ] Ordinary content is not coated in Liquid Glass.
- [ ] Standard framework rendering is used where available.
- [ ] Custom treatment is sparse and has a stated purpose.
- [ ] Foreground uses semantic styles and stays legible on varied backgrounds.
- [ ] Light, dark, increased-contrast, reduced-transparency, and motion settings were tested.
- [ ] Web/cross-platform treatment has an opaque fallback.
- [ ] Scroll and animation performance were profiled.
- [ ] The implementation is called an approximation when it is one.

## Common failures

- A static blur recipe presented as “exact Liquid Glass.”
- Glass on list rows, every card, page backgrounds, and nested controls.
- Hard-coded white labels that disappear over a bright scene.
- Borders and shadows piled on to repair unclear hierarchy.
- A custom navigation bar that loses safe-area, scrolling, focus, or accessibility behavior.
- No response to reduced transparency or increased contrast.
- Taking a material from one platform and applying it unchanged to another.
