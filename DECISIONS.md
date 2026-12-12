# Decisions

- **Deliverable:** game, a side-scrolling story platformer, one continuous walk through four areas. No chapter screens or numbers.
- **Anchor:** none
- **Story order (the user's rule):** the hero must not learn he is a placeholder early. Village = only repetition feels odd. Road = an unseen voice pulls him back, he resists, the script breaks; glitches exist only AFTER that. Clockworks (gears appear here first) = the archive reveals it, then the dev's cursor hunts him. Unfinished = chase, three locks, the dev deletes his own locks, the player types the hero's name.
- **No spoilers up front:** title and browser tab say Willowmere; memories are fireflies and saves are lanterns until the script breaks.
- **Frame:** 640×360, hero 26 px, wide side camera; art mood from the user's reference (dark brick, huge wheels, small warm lamps, lit ledge edges).
- **Text:** body text is the UI font at 2× (14 px high), names 1× bold. Plates wrap, so lines can be any length.
- **People:** 12 villagers with a line for each of three days, 3 travellers on the road. `folk` in an area file adds more.
- **Depth:** walls .565, leaf masses .515, wheels .465–.49, lantern bodies .43, bulbs .42. Smaller is nearer.
- **Fair play:** nothing attacks during a held dialogue; delete boxes never hunt where the level makes him wait; gaps stay under one jump.
