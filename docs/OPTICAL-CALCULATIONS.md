# Optical calculations 📷

The planning tools show what changes when an input changes. None is a calibration reference or a substitute for a camera meter. Keep units explicit and retain the unrounded calculations for comparison until the final display.

## Frame and filter are independent

Crop Lens divides the reference diagonal by the active diagonal, both in millimeters. A 36 × 24 mm reference and a 23.5 × 15.6 mm active area give a factor near 1.53; multiplying a 35 mm nominal focal length gives roughly 53.7 mm equivalent diagonal framing. The focal length itself does not change, and the diagonal result doesn't make two different aspect ratios identical.

Density Stack uses the ideal stop model: add the two filter stops, multiply the base shutter by 2 to that power, and divide 100 by the same factor for percent transmission. Three front stops and two rear stops total five; a 4 ms baseline becomes a nominal 128 ms. Real filters can introduce color shift, leakage, reflections and uneven transmission, particularly under different illumination. Do not conflate this neutral idealization with Light Proof's illustrative channel model.

See the [studio card](../examples/studio-card/index.html) for these two examples in an independent host. Changing the crop dimensions does not change the nominal filtered shutter, or vice versa.

## Use the API's limits

The public `calculate` functions return `null` for missing or out-of-range data. An incomplete entry does not emit a valid result. The UI rounds numbers for presentation; API consumers can round once at the output. Use the [API](API.md) and [verification](VERIFICATION.md) for the other eight tools, including the separate recorded aperture event.
