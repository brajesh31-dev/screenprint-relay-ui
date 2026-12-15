# API

`relay-timeline` exposes a deep-copy committed array `value` of id/name/duration records. Duration units are integer milliseconds (100–4000 per frame). `relay-sequence` dispatches each changed save, not playback, moves or cancel. `frameAt(frames,elapsed)` is a pure frame lookup with boundary frames starting at their accumulated predecessor duration.

For the nine other tags, `value` gives the current input record. The standalone modules export `calculate(value)` and the umbrella exposes `calculateCrop`, `calculateFrames`, `calculateSlate`, `calculateDialogue`, `calculateContact`, `calculateCaption`, `calculateContrast`, `calculateNames`, and `calculateCue`. Invalid values return null. Valid edits emit `relay-{slug}` with both input and result fields. All events bubble and compose.

- Crop returns w/h and x/y in source pixels, plus safeW/safeH.
- Frames returns inclusive frames and fps, with a 3-place display duration in seconds.
- Slate returns the structured id.
- Dialogue returns word count, budget, remaining and estimated seconds needed. It is deliberately a whitespace-based text estimate, not a speech model.
- Contact returns capacity, sheets and unused positions.
- Caption returns lines and oversized words; it counts Unicode code points, not visual widths.
- Contrast returns ratio plus normal and large AA outcomes for solid colors. It does not evaluate textured frames or rendered compositing.
- Names returns the filenames; it never writes files.
- Cue returns A and B objects with first, last and count; the cue is B's first frame.
