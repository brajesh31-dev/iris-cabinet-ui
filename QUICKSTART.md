# Quickstart 📷

Use a local HTTP server in the checkout, then open the gallery:

~~~sh
python3 -m http.server 8000
~~~

Start with Crop Lens or Density Stack, input sample dimensions or filter stops, and read the validated result. Try the [studio card](examples/studio-card/index.html) to confirm the two calculations stay independent. The original iris has a distinct two-part action: change the visible aperture, then hold to record. Canceling a hold doesn't change the recorded state.

For a stable install, verify a GitHub Release tarball checksum and install that local file, or use the existing authenticated GitHub Packages scope. A browser CDN URL should be tag-pinned. Do not place registry tokens in a README or a JavaScript import. [Integration](docs/INTEGRATION.md) has a bare module example and [Release](RELEASE.md) distinguishes a site deployment from a registry version.
