-- Copy the lines you want into ~/.config/hypr/bindings.lua.
-- Change the chords if your keymap already uses them.
o.bind("SUPER + ALT + J", "Open Jarvis Pilot", "jarvis-pilot")
o.bind("SUPER + ALT + ESCAPE", "Stop Jarvis Pilot", "jarvis-pilot --stop")

hl.window_rule({
    name = "jarvis-pilot-deck",
    match = { title = "^Jarvis Pilot$" },
    float = true,
    pin = true,
    move = { "monitor_w * 0.5 - window_w * 0.5", 40 },
})
hl.window_rule({
    name = "jarvis-pilot-hud",
    match = { title = "^Jarvis Pilot HUD$" },
    float = true,
    no_focus = true,
    no_initial_focus = true,
    move = { 0, 0 },
    size = { "monitor_w", "monitor_h" },
})
