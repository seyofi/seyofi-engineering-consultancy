# Design system

## Idea

A **mansoob** is the height of any element on a drawing, measured from a single zero point. Everyone on site reads from it. The identity borrows the language of drawings: level marks, grid paper, title blocks and one red dimension line.

## Colour

| Name | Value | Use |
|---|---|---|
| Paper | `#F3F5F4` | Page background |
| Surface | `#FFFFFF` | Panels and forms |
| Pine | `#12302B` | Text, lines, dark bands |
| Moss | `#4C5F5A` | Secondary text |
| Concrete | `#C9CFCD` | Dividers |
| Survey red | `#C4302B` | Primary action, level marks, errors |

Red is spent sparingly: the main action, the survey marks and mistakes. Tokens live in `src/app/globals.css`.

## Type

IBM Plex Sans Arabic for both scripts, weights 400, 500, 600 and 700, self-hosted. Western digits are used in both languages.

## Layout

- Breakpoints: 561px, 761px, 1001px and 1240px.
- Logical properties (`start`, `end`, `ms`, `ps`) so one layout serves right-to-left and left-to-right.
- Square corners and solid 2px pine borders, like a drawing sheet.

## Signature elements

| Element | Meaning |
|---|---|
| Building section | Each level is a service. Choosing a level explains it. |
| Red dimension line | Supervision, which runs across every level. |
| Level marks (`±0.00`) | Order of services from ground to roof. |
| Title block | A project's type, area, city and scope, as on a drawing. |

## Interaction

- Controls are at least 44px tall where a finger presses them.
- The focus ring is 3px and takes its colour from the surface: pine on light, white on dark (`.on-dark`, `.on-light`).
- Motion is minimal and respects `prefers-reduced-motion`.
- Errors are listed above the form, linked to their fields and focused.
- Demonstration results say plainly that nothing was sent.

## Voice

Short, direct sentences. Buttons say what they do. Nothing claims clients, results, licences or awards.
