# Iris Cabinet UI

![Original green-enamel iris assembly in a carved brass setting](docs/hero.svg)

Ten independent browser-native optical instruments. Drag the flagship iris or set it from its native range, then hold the shutter to record. The rest of the bench calculates practical optics and production estimates using controls you can inspect and reuse.

## Start the bench

Run `python3 -m http.server 8000` and open `http://localhost:8000/`. The gallery contains the actual devices, and each runs on its own.

| Device | Isolated demo | Job |
| --- | --- | --- |
| Exposure Dial | [exposure-dial](exposure-dial/index.html) | Adjust the eight-blade aperture; preview and record. |
| View Cone | [view-cone](view-cone/index.html) | Estimate horizontal and vertical view angles. |
| Crop Lens | [crop-lens](crop-lens/index.html) | Compare diagonal crop factor and equivalent focal length. |
| Scan Plate | [scan-plate](scan-plate/index.html) | Convert scan ppi into raster and print dimensions. |
| Light Proof | [light-proof](light-proof/index.html) | Preview modeled channel transmission and backlight warmth. |
| Density Stack | [density-stack](density-stack/index.html) | Stack ideal ND filters and check corrected shutter. |
| Focus Rack | [focus-rack](focus-rack/index.html) | Space distance marks evenly in diopters. |
| Exposure Balance | [exposure-balance](exposure-balance/index.html) | Match exposure after changing f-number and ISO. |
| Interval Register | [interval-register](interval-register/index.html) | Separate exposure time, idle time, and shoot duration. |
| Field Wedge | [field-wedge](field-wedge/index.html) | Estimate near/far depth of field from thin-lens assumptions. |

Pack independently with `npm pack ./exposure-dial` (or another slug), then install the archive from a separate directory. Individual scope is `@brajesh31-dev/iris-cabinet-ui-{slug}`. For the umbrella `@brajesh31-dev/iris-cabinet-ui`, use `npm pack .`.

Read [API](docs/API.md), [mechanics](docs/ARCHITECTURE.md), [accessibility](ACCESSIBILITY.md) and [verification](docs/VERIFICATION.md). Instrument graphics are illustrative, not color management, calibration, or a substitute for measuring actual optics. [Release gates](RELEASE.md) are distinct from local archives. [MIT](LICENSE), Brajesh Kumar.

## Published use

[Open the direct gallery](https://brajesh31-dev.github.io/iris-cabinet-ui/) · [Release assets](https://github.com/brajesh31-dev/iris-cabinet-ui/releases).

Configure `@brajesh31-dev` for `https://npm.pkg.github.com` and authenticate locally. Install `@brajesh31-dev/iris-cabinet-ui@1.0.0` for the complete bench or install the scoped instrument named in the table. The tagged browser source works from a static server; the lamps, texture, glass and synthesized shutter sounds are self-contained. Do not check credentials into the project.
