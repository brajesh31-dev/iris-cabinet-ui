# Iris Cabinet architecture 🧩

The optical cabinet is a static gallery and ten native browser modules. Each component ships its own visual assets, drawing logic, labeled controls, README and license. An independent import registers one tag; the umbrella imports all ten. The original textures, shadows, lenses and synthesized shutter audio are local, with no network service or image upload.

~~~mermaid
flowchart LR
   Input["Native inputs in an instrument"] --> Read["Read a copied input record"]
   Read --> Calc["Calculate from declared ranges and units"]
   Calc -->|Valid| Model["Draw and announce the result"]
   Calc -->|Invalid or incomplete| Invalid["Show invalid input, no valid result event"]
   Model --> Event["Emit a stable instrument-specific event"]
   Event --> Host["Optional application output"]
   Dial["Flagship iris draft"] --> Hold["Hold and release to record"]
   Hold -->|Completed| Store["Record aperture and emit iris-record"]
   Hold -->|Cancelled| Restore["No new recording"]
~~~

## Separate models from display

Nine calculators expose a pure `calculate(record)` and copied public inputs. They do not share internal state. A host should round for display rather than expecting a rounded event payload. The flagship dial is different: an aperture preview is available before a deliberate recording, and canceling a hold never emits `iris-record`. Optional synthetic sound reports a completed interaction and remains off until the person activates it.

The [studio card](../examples/studio-card/index.html) intentionally chooses two instruments that do not depend on each other. Its host reads copied field values through the public interface and projects two results side by side. On an incomplete field it says which calculation is invalid instead of displaying a stale valid number. Shadow selectors are not a host API.

## Delivery

The Pages build copies a static allowlist and a source revision marker. The release system packages one umbrella and ten independent instrument modules from the original source. A gallery deployment does not itself replace an existing package or release asset. See [Integration](INTEGRATION.md), [Optical calculations](OPTICAL-CALCULATIONS.md), [Accessibility](../ACCESSIBILITY.md) and [Verification](VERIFICATION.md).
