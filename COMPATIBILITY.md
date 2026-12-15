# Compatibility

The instruments use native custom elements, shadow DOM, ES modules, SVG and CSS. Use HTTP instead of opening local HTML directly. The repository tooling uses Node 22 or newer; package consumption in an app still requires browser registration. Verify your own browser, assistive technology, device viewport and reduced-motion preferences.

The baseline Chromium checks exercise the existing gallery and isolates; they do not prove full accessibility or identical color rendering. The optional synthesized shutter audio requires explicit activation; a missing audio permission does not make visual recording unusable. See [Accessibility](ACCESSIBILITY.md) and [Verification](docs/VERIFICATION.md).
