# Embed an optical instrument

Import a leaf module in an HTML page served over HTTP. For example, the Crop Lens ships as a self-contained browser module:

~~~html
<script type="module" src="./crop-lens/crop-lens.js"></script>
<iris-crop-lens></iris-crop-lens>
~~~

The umbrella is useful when a gallery needs all ten tags. Use a leaf export when a tool should register independently. In server rendering, import on the client and wait for the tag's definition before reading from it. The package files do not imply a dependency on the live gallery.

## Use the appropriate signal

A valid crop edit emits `iris-crop-lens`. Checking a single calculator's event is useful if your app should only receive accepted results. For a preview composed of multiple calculators, invalid edits also matter: the studio card listens to native `input`, reads each public copied input record, and calls the exported calculators. It does not read an internal text node, refocus the person to complete the number, or carry forward a stale plan. The dial uses `iris-record` when a hold actually commits.

## Scope and privacy

Use consistent units and show where the model has been rounded. Actual framing and metering should be verified from appropriate samples. The demo doesn't read or send media. A host that adds photo uploads, storage or analytics owns those decisions and shouldn't use the demo to imply otherwise. See [Optical calculations](OPTICAL-CALCULATIONS.md) and the [full API](API.md).
