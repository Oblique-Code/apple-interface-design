# Motion and direct manipulation

Motion should explain cause, state, continuity, and hierarchy. The goal is not “more animation”; it is less uncertainty.

## Evidence boundary

APPLE guidance supports purposeful, familiar motion; system components; adaptation to input method; and respect for Reduce Motion. Apple’s *Designing Fluid Interfaces* session demonstrates direct tracking, interruptibility, velocity continuity, projection, and spring behavior.

Implementation parameters in this file are HOUSE defaults unless a linked framework document defines them. A spring library’s `damping` value is not automatically the same as a damping ratio in another API.

Primary sources:

- <https://developer.apple.com/design/human-interface-guidelines/motion>
- <https://developer.apple.com/videos/play/wwdc2018/803/>
- <https://developer.apple.com/design/human-interface-guidelines/accessibility>

## Interaction contract

### Press

- Show visual feedback as soon as a press begins.
- Commit the action on the control’s normal activation event, typically release/click, so moving away can cancel where the platform expects it.
- Do not execute navigation, payment, or deletion on raw pointer-down merely to feel fast.
- Keep focus, keyboard activation, assistive technology, and pointer semantics equivalent.

### Drag

- Preserve the offset where the person grabbed the object; do not jump its center to the pointer.
- Track the controlling input closely after a small intent threshold where gesture disambiguation requires one.
- Capture or otherwise retain the pointer/gesture stream when it leaves the element.
- Keep a short timestamped position history so release velocity is stable rather than based on one noisy event.
- Provide a visible control alternative for essential outcomes.

### Release and settle

- Choose a destination from position, velocity, allowed states, and product intent—not position alone when momentum is meaningful.
- Begin the settle from the current displayed value and hand off release velocity when the animation system supports it.
- Bound the result. A fast flick must not invent a nonexistent page or skip a destructive confirmation.
- Keep rubber-band resistance only at real boundaries and return cleanly.

### Interruption

- A gesture-driven object remains grabbable while settling.
- Retarget from the current presentation state, not the previous target.
- Preserve velocity continuity when the engine supports it; avoid a visible jump or stop-start seam.
- Never lock all input solely to let a decorative animation finish.

## Choose the simplest adequate tool

| Need | Appropriate tool |
| --- | --- |
| Hover, focus, color, or small noninteractive state change | CSS/native transition or short state animation |
| Enter/exit with no direct manipulation | Platform transition, keyframe, or easing with symmetric path |
| Drag, swipe, sheet, reorder, or toss | Gesture state plus interruptible spring/decay engine |
| Shared spatial continuity | Platform transition/navigation API where available |
| Loading/progress | Semantic progress first; animation only if it improves understanding |

CSS transitions are not categorically wrong. They are insufficient when the interaction requires live velocity handoff, projection, or arbitrary mid-flight grabbing that the chosen implementation cannot provide.

## Spatial consistency

- Enter and leave along a path that preserves the understood source and destination.
- Anchor a popover or menu to the control that produced it.
- Keep background/content movement subordinate to the foreground action.
- Preserve the person’s context when layout changes. Motion should help track an element, not celebrate the breakpoint.
- Avoid parallax or z-axis motion when it adds vestibular load without task value.

## Springs and timing

Use behavior-oriented parameters where possible:

- **Response:** how promptly the interface reaches a useful state.
- **Damping/overshoot:** whether momentum is visible and how quickly it settles.
- **Initial velocity:** continuity from direct manipulation.
- **Rest threshold:** when work can stop without visible jitter.

Start utility motion without overshoot. Add limited overshoot only when it communicates physical momentum or state, not as a universal signature.

Do not copy a duration or spring tuple across libraries without checking units and behavior. Test on device, at normal speed, under load, and frame-by-frame for seams.

## Reduced motion

Reduced motion preserves meaning while reducing spatial/vestibular load.

- Replace large translation, zoom, parallax, depth, blur animation, and repeated oscillation with an immediate state change or restrained fade when needed.
- Remove bounce and long momentum unless direct tracking is necessary for control.
- Do not hide content or skip state feedback when motion is reduced.
- Avoid autoplaying or looping motion without pause/control.
- Keep user-controlled movement tied to input where doing so is more comfortable than autonomous motion.
- Test the actual system preference, not only a code branch.

Web baseline:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    scroll-behavior: auto !important;
  }

  [data-spatial-transition] {
    animation: none;
    transition: opacity 120ms linear;
    transform: none;
  }
}
```

The `120ms` value is a HOUSE example, not an Apple constant. A product may choose no animation.

## Performance

- Prefer compositor-friendly transform and opacity for web motion, but measure rather than cargo-cult `will-change`.
- Avoid animating layout, large blur regions, or expensive shadows during direct manipulation unless profiling shows headroom.
- Do not hold main-thread work in the input-to-feedback path.
- Use the display-synchronized animation mechanism provided by the platform.
- Test realistic content, lower-end supported hardware, thermal/load conditions, and screen refresh rates.
- Smoothness is continuity and correct frames, not only a nominal frame-rate number.

## Haptics and sound

- Use system feedback patterns when they match the event.
- Trigger once at the meaningful commit or boundary, not continuously each frame.
- Keep visual, audio, and haptic feedback causally aligned.
- Never make sound or haptic feedback the only signal.
- Respect platform settings and hardware availability; web vibration is not a substitute for native haptic semantics.

## Motion acceptance tests

- [ ] Press feedback appears promptly; business action commits at the correct semantic event.
- [ ] Drag retains grab offset and tracks input without a jump.
- [ ] Slow release, fast release, reversal, and boundary overshoot choose valid targets.
- [ ] Re-grabbing during settle does not jump or wait for completion.
- [ ] Enter/exit preserves source, destination, and focus.
- [ ] Keyboard and assistive-tech activation receive equivalent state feedback.
- [ ] Reduce Motion removes unnecessary spatial movement without removing information.
- [ ] Background tab, interruption, resize, and route changes leave a valid final state.
- [ ] Target-device profiling shows no input lag or sustained frame drops.

## Common failures

- Starting a new animation from a stale logical target.
- Fixed-duration keyframes for a surface the user can grab mid-flight.
- Animating every list item to prove polish.
- Spring bounce on routine menus, forms, and repeated actions.
- Press feedback that commits irreversible work too early.
- Reduced motion implemented as “display: none.”
- A web animation recipe presented as an Apple specification.
