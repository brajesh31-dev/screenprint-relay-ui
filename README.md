# Screenprint Relay UI

![Original comic-style storyboard with a halftone flare, coil and diagonal cut](docs/hero.svg)

Ten browser-native working controls for storyboard timing, layout, screen ink checks, and sequence handoff. Everything runs directly in the gallery; nothing needs media upload.

Run `python3 -m http.server 8000` and open `http://localhost:8000/`.

| Instrument | Isolated demo | What it does |
| --- | --- | --- |
| Panel timing | [Timeline](timeline/index.html) | Reorder and time a draft; preview against real duration; save or restore. |
| Crop aperture | [Crop](crop/index.html) | Calculate centered integer crop geometry and safe inset. |
| Frame interval | [Frames](frames/index.html) | Count the inclusive output frames and report exact duration as a fraction. |
| Shot slate | [Slate](slate/index.html) | Copy a structured scene, shot and take identifier. |
| Dialogue pace | [Dialogue](dialogue/index.html) | Check a rough delivery budget in words. |
| Contact sheet | [Contact](contact/index.html) | Count thumbnail sheets and leftover slots. |
| Caption wrap | [Caption](caption/index.html) | Lay out text without chopping words and flag long tokens. |
| Ink contrast | [Contrast](contrast/index.html) | Compare solid sRGB colors against text contrast thresholds. |
| Sequence names | [Names](names/index.html) | Produce ordered, padded PNG filenames. |
| Cue split | [Cue](cue/index.html) | Divide an inclusive interval into two exact non-overlapping frame ranges. |

Each slug installs independently as `@brajesh31-dev/screenprint-relay-ui-{slug}`. For example, run `npm pack ./timeline` and install the generated tarball from a fresh directory with `npm install --offline /absolute/path/to/archive.tgz`. `npm pack .` creates the umbrella. All local packages contain just library code and licensing/docs.

See [API](docs/API.md), [architecture](docs/ARCHITECTURE.md), [accessibility](ACCESSIBILITY.md), and [verification](docs/VERIFICATION.md). Local builds and tarballs are not public publication. Follow [release gates](RELEASE.md) for hosted checks.

Original art and code by Brajesh Kumar · [MIT](LICENSE).

## Install the release

[Live gallery](https://brajesh31-dev.github.io/screenprint-relay-ui/) · [Versioned downloads](https://github.com/brajesh31-dev/screenprint-relay-ui/releases)

For GitHub Packages, set the `@brajesh31-dev` scope to `https://npm.pkg.github.com` and authenticate locally. Install `@brajesh31-dev/screenprint-relay-ui@1.0.0` for all ten instruments or install just the package for one slug. The tagged browser archive can be served with no build or registry account. Keep credentials out of the checkout.
