# UI Guidelines

## Component Library

- **Material UI (MUI)** is required for all UI components. Do not use raw HTML elements or other component libraries where an MUI equivalent exists.
- Use MUI's `ThemeProvider` and `createTheme` to apply the global theme consistently across the app.

## Theme & Color Palette

The app uses a **synthwave / retro-80s** aesthetic. Apply the following palette via the MUI theme:

| Role             | Color     | Hex       |
|------------------|-----------|-----------|
| Background       | Deep navy | `#0d0d2b` |
| Surface / Paper  | Dark purple | `#1a1a3e` |
| Primary          | Hot pink  | `#ff2d78` |
| Secondary        | Neon cyan | `#00f5ff` |
| Accent           | Electric purple | `#bc00ff` |
| Text primary     | White     | `#ffffff` |
| Text secondary   | Soft lavender | `#c0b3e8` |
| Error            | Neon red  | `#ff4444` |
| Success          | Neon green | `#39ff14` |

- Use gradients sparingly to reinforce the synthwave feel (e.g., `linear-gradient(135deg, #ff2d78, #bc00ff)`).
- Avoid plain white or light backgrounds — keep surfaces dark.

## Typography

- Use a retro-flavored or monospace-adjacent font. Recommended: **"Orbitron"** (Google Fonts) for headings, **"Roboto Mono"** or **"Share Tech Mono"** for body text.
- Headings may use a subtle neon text-shadow to emulate a glowing CRT effect:
  ```css
  text-shadow: 0 0 8px #ff2d78, 0 0 16px #bc00ff;
  ```

## Buttons

- All buttons must use MUI's `Button` component.
- Use **rounded, pill-style buttons** (`borderRadius: 50px`) for a soft 80s feel.
- Primary action buttons use the hot-pink primary color with a glowing box-shadow:
  ```css
  box-shadow: 0 0 10px #ff2d78, 0 0 20px #ff2d78;
  ```
- Buttons should have a subtle hover animation (scale up slightly or intensify the glow).
- Avoid sharp square corners on interactive elements.

## Layout & Spacing

- Center the main task list container with a max width of `720px`.
- Use MUI's `Stack` and `Box` for layout — avoid custom CSS grid/flex where MUI spacing props suffice.
- Generous padding inside cards (`p: 2` or `p: 3`) to keep the UI breathable.

## Cards & Surfaces

- Task items should be displayed as MUI `Card` components with a dark surface color and a subtle colored left border to indicate priority:
  - High: `#ff2d78` (hot pink)
  - Medium: `#bc00ff` (electric purple)
  - Low: `#00f5ff` (neon cyan)
- Cards should have a soft neon `box-shadow` on hover.

## Icons

- Use **MUI Icons** (`@mui/icons-material`) throughout. Do not use other icon libraries.

## Overall Vibe Checklist

- Dark background at all times — no light mode.
- Neon accent colors on interactive elements.
- Glowing shadows on focused inputs, buttons, and cards.
- Rounded corners everywhere (no sharp edges).
- Subtle scanline or grid overlay on the page background is optional but encouraged.
