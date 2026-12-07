# Design system

## Idea

A **mansoob** is the height of any element on a drawing, measured from a single zero point. The identity joins two things: the language of drawings (level marks, title blocks, one red dimension line) and the character of Saudi architecture (a deep sky, regional materials, the stepped Najdi parapet).

## Colour

| Name | Value | Use |
|---|---|---|
| Paper | `#F3F5F4` | Page background |
| Surface | `#FFFFFF` | Panels and forms |
| Pine | `#12302B` | Text, lines, dark bands |
| Moss | `#4C5F5A` | Secondary text |
| Concrete | `#C9CFCD` | Dividers |
| Survey red | `#C4302B` | Primary action, level marks, errors |

| Sky | `#0D2C47` to `#F1D6A7` | Home hero; inner page headers use its dark half |
| Sand | `#F4ECDC` | Project and role backgrounds |
| City tiles | Najd `#8F5A32`, Hejaz `#22647A`, east coast `#24604F`, highlands `#8C3A2C` | Behind floor plans |

Red is spent sparingly: the main action, the survey marks and mistakes. Tokens live in `src/app/globals.css`.

## Type

Alexandria (600 and 800) for headlines, IBM Plex Sans Arabic (400 to 700) for everything else, both self-hosted. Western digits are used in both languages.

## Layout

- Breakpoints: 561px, 761px, 1001px and 1240px.
- Logical properties (`start`, `end`, `ms`, `ps`) so one layout serves right-to-left and left-to-right.
- Square corners and solid 2px pine borders, like a drawing sheet.

## Signature elements

| Element | Meaning |
|---|---|
| City villa | The visitor picks a city and the same villa takes on its regional style. Illustrative, not official guideline text. |
| Exploded building | Each floating layer is a service; supervision is the red dimension line across all of them. |
| Stepped parapet edge | Where the sky header or closing band meets the page. |
| Level marks (`±0.00`) | Order of services from ground to roof. |
| Title block | A project's type, area, city and scope, as on a drawing. |

## Interaction

- Controls are at least 44px tall where a finger presses them.
- The focus ring is 3px and takes its colour from the surface: pine on light, white on dark (`.on-dark`, `.on-light`).
- Two moments of motion: the villa assembles, and the building comes apart. Both respect `prefers-reduced-motion`.
- Errors are listed above the form, linked to their fields and focused.
- Demonstration results say plainly that nothing was sent.

## Voice

Short, direct sentences. Buttons say what they do. Nothing claims clients, results, licences or awards.
