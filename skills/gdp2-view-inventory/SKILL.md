---
name: gdp2-view-inventory
description: Read and present the project's reusable-object inventory without changing it. Use for /gdp2-view-inventory, or when you need to see what reusable objects already exist.
---

# view inventory

Run this in the game project, not in the gdpstack plugin folder. This skill only reads and presents the current inventory. Do not modify the project, and do not modify the inventory file.

The inventory is `.cursor/gdpstack/inventory.md`. It must list every reusable object in the project, not a sample. In Godot, reusable objects are nodes and scenes. On other engines, use the equivalent reusable objects.

## Read and present

1. Read `.cursor/gdpstack/inventory.md` if it exists.
2. Present the current inventory to the user: the index, then the per-object entries (Where, What it is, Users, Variants, Exceptions or notes).
3. Do not invent entries in the reply to make the inventory look complete.

## If it is missing or incomplete

If the file is missing, say so clearly, and point the user to `/gdp3-update-inventory` (and to `/gdp1-setup` if the project has not been set up yet). Do not write the file from this skill.

If the file exists but looks incomplete (empty index, placeholder-only entries, or you already know a reusable object in the project that is not listed), say so clearly and point to `/gdp3-update-inventory`. Do not silently invent a complete inventory in the reply.

Do not start `/gdp3-update-inventory` unless the user asks.
