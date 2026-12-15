# Contributing

Keep one file per commit. Test mouse and native touch, keyboard, reduced motion, exact math and offline import. Keep art original, controls meaningful, and optional audio off by default.

## Reproduce and review changes

Exercise the original gallery, the afflicted standalone route, and any host fixture that uses the public API. State the input values, units and expected number. A copied public record is not a direct handle on the component's state. Test (a) ordinary sample values, (b) a supported limit and (c) invalid or missing values. Calculator changes must include their unit-model assumptions and be reviewed against the intended domain. Never hide a math difference by adjusting display rounding.

For the flagship iris, keep the draft preview and accepted record separate. Test real keyboard and pointer, cancel a hold, and check reduced motion. Preserve original vector layers and licenses. Add only focused tests and relevant guides; keep one file per meaningful commit. Do not include anyone's actual photos or account information in an issue.

See [Verification](docs/VERIFICATION.md) for commands, [Support](SUPPORT.md) for reporting, and [Security](SECURITY.md) for the private report route. Local packing or hosting does not authorize registry publication.
