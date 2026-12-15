# Architecture

The timeline uses a transactional draft separate from the saved order. The rail uses buttons and directional selection. Playback resolves the active panel from live elapsed time with an accumulated interval, not a fixed frame delay; a late browser paint skips to the correct panel. The visual aperture starts a sharp local shutter motion only when the timeline crosses into another panel. Prior imagery becomes a ghost and the rendered progress band tracks elapsed duration. The nine calculator/editor modules have no runtime dependencies and publish separately.
