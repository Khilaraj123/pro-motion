# Workflow 01: Ideation & Visual Direction

> "A great video begins with absolute clarity on the single core idea the audience must remember."

---

## 1. Prompt Deconstruction Framework

When given a prompt such as:
> *"Create a 30-second premium animated explainer about how an HTTP request travels through ASP.NET Core."*

Follow this 5-step deconstruction:

### Step 1: Identify the Single Core Takeaway (The North Star)
- *Example*: "ASP.NET Core processes requests through a bi-directional Russian-doll middleware pipeline hosted by Kestrel, unwinding in reverse."
- *Rule*: If the viewer forgets everything else, this is the one mental model they must retain.

### Step 2: Determine Video Constraints
- Duration: 30 seconds (900 frames at 30fps).
- Aspect Ratio: 16:9 (1920x1080) for YouTube/Desktop, or 9:16 (1080x1920) for Mobile Reels/Shorts.
- Target Audience: Software engineers, architects, backend developers.

### Step 3: Select the Visual Style
Consult the [Style Catalog](../references/visual-styles/INDEX.md):
- *Chosen Style*: **Isometric Motion Graphics** combined with **Premium Product** elements.
- *Reasoning*: Pipelines and network packets benefit immensely from spatial depth, glowing bus lines, and architectural layering.

### Step 4: Map the Metaphor
- *Abstract Concept*: Kestrel -> Pipeline -> Controller -> Response.
- *Visual Metaphor*: A glowing electric cyan packet passing through illuminated sequential security gates in a dark-mode obsidian server chamber.

### Step 5: Establish the Design System Token Sheet
- Background: `#0B0F17` (Deep Obsidian)
- Container Card: `#161F30` with `1px solid #2A3B54`
- Active Flow Color: `#00D2FF` (Electric Cyan)
- Authentication Gate: `#F59E0B` (Amber)
- Endpoint Execution: `#10B981` (Emerald)
- Typography: `Space Grotesk` (Headers) + `JetBrains Mono` (Code/Labels)
