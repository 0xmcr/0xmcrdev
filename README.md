# 0xmcrdev — Official Brand Kit & Asset Exporter

> **In codice veritas // trust, verified.**

Official brand package for **Maheshwar Chandra Roy ([@0xmcrdev](https://x.com/0xmcrdev))** — featuring the **Owl-Falcon Hybrid** vector logo component (`0xmcrdev.tsx`), 3D master artwork (`assets/`), and a zero-metadata 4K multi-format exporter (`0xmcrdev.py`).

---

## Brand Showcase

<p align="center">
  <img src="./exports/0xmcrdev_avatar_1000x1000.png" alt="0xmcrdev 3D Owl-Falcon Hybrid Avatar" width="280" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="./exports/0xmcrdev_fullbody_1200x1200.png" alt="0xmcrdev 3D Owl-Falcon Hybrid Full Body" width="280" />
</p>

| Asset | Resolution | Purpose |
| --- | --- | --- |
| [`exports/0xmcrdev_avatar_4k.png`](./exports/0xmcrdev_avatar_4k.png) | `4096 × 4096` | 4K Avatar — displays, print, high-zoom |
| [`exports/0xmcrdev_avatar_4k.webp`](./exports/0xmcrdev_avatar_4k.webp) | `4096 × 4096` | 4K Avatar — fast-loading web |
| [`exports/0xmcrdev_avatar_1000x1000.png`](./exports/0xmcrdev_avatar_1000x1000.png) | `1000 × 1000` | X (Twitter) & social avatar |
| [`exports/0xmcrdev_avatar_1000x1000.jpg`](./exports/0xmcrdev_avatar_1000x1000.jpg) | `1000 × 1000` | Lightweight sharing & invoices |
| [`exports/0xmcrdev_fullbody_4k.png`](./exports/0xmcrdev_fullbody_4k.png) | `4096 × 4096` | 4K Full-Body — hero, print, 3D reference |
| [`exports/0xmcrdev_fullbody_4k.webp`](./exports/0xmcrdev_fullbody_4k.webp) | `4096 × 4096` | 4K Full-Body — fast-loading web hero |
| [`exports/0xmcrdev_fullbody_1200x1200.png`](./exports/0xmcrdev_fullbody_1200x1200.png) | `1200 × 1200` | Web & social full-body PNG (1:1 safe-framed) |
| [`exports/0xmcrdev_fullbody_1200x1200.jpg`](./exports/0xmcrdev_fullbody_1200x1200.jpg) | `1200 × 1200` | Web & social full-body JPG (1:1 safe-framed) |
| [`exports/0xmcrdev_favicon.ico`](./exports/0xmcrdev_favicon.ico) | `16–256 px` | Multi-size browser favicon |

---

## Clone & Quick Start

```bash
git clone https://github.com/0xmcr/0xmcrdev.git
cd 0xmcrdev
```

---

## Repository Structure

```text
0xmcrdev/
├── 0xmcrdev.tsx                   # Reusable React/TypeScript SVG logo component (McrLogo)
├── 0xmcrdev.py                    # Python CLI exporter (Avatar + Full-Body 4K & web + ICO)
├── assets/
│   ├── 0xmcrdev_avatar_master.png   # 1000x1000 3D Owl-Falcon Hybrid bust avatar
│   └── 0xmcrdev_fullbody_master.png # 1280x1280 3D Owl-Falcon Hybrid full-body mascot (1:1 safe-framed)
├── exports/                       # Generated clean, metadata-free 4K & web formats
│   ├── 0xmcrdev_avatar_4k.png
│   ├── 0xmcrdev_avatar_4k.webp
│   ├── 0xmcrdev_avatar_1000x1000.png
│   ├── 0xmcrdev_avatar_1000x1000.jpg
│   ├── 0xmcrdev_fullbody_4k.png
│   ├── 0xmcrdev_fullbody_4k.webp
│   ├── 0xmcrdev_fullbody_1200x1200.png
│   ├── 0xmcrdev_fullbody_1200x1200.jpg
│   └── 0xmcrdev_favicon.ico
├── package.json
├── requirements.txt
├── tsconfig.json
├── react-shim.d.ts
├── LICENSE
└── README.md
```

---

## 1. Using the React / Next.js Logo (`0xmcrdev.tsx`)

Copy `0xmcrdev.tsx` directly into your React, Vite, or Next.js project (requires React 18+ and Tailwind utility classes for wordmark sizing/color, or standard CSS).

### Quick Examples

```tsx
import { McrLogo } from "./0xmcrdev";

// 1. Default: Owl-Falcon Mark + Wordmark
<McrLogo variant="full" size="md" theme="dark" />

// 2. Icon Only (Navbar, App Icon, Badge)
<McrLogo variant="icon" size={40} theme="auto" />

// 3. Light / Printable Invoice & Billing Header
<McrLogo variant="full" size="lg" theme="light" />

// 4. Wordmark Only
<McrLogo variant="wordmark" size="xl" theme="dark" />

// 5. Custom Brand Colors
<McrLogo
  variant="full"
  theme="dark"
  colors={{
    primary: "#F59E0B",
    accent: "#10B981",
  }}
/>
```

### Component Props (`McrLogoProps`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"full" \| "icon" \| "wordmark"` | `"full"` | Show emblem + wordmark, emblem only, or text only. |
| `size` | `"sm" \| "md" \| "lg" \| "xl" \| number` | `"md"` | Predefined preset (`24`/`32`/`44`/`56` px) or custom pixel height. |
| `theme` | `"auto" \| "dark" \| "light"` | `"auto"` | Adapts wordmark and emblem contrast for dark UI or white invoice paper. |
| `colors` | `Partial<McrBrandColors>` | `undefined` | Override `primary`, `secondary`, `accent`, or `plumage` hex colors. |
| `label` | `string` | `"0XMCRDEV"` | Custom wordmark text. |
| `className` | `string` | `""` | Additional CSS classes for the outer wrapper. |
| `onClick` | `() => void` | `undefined` | Optional click handler. |

---

## 2. Exporting Clean 4K & Web Image Formats (`0xmcrdev.py`)

`0xmcrdev.py` uses progressive 2× Lanczos upscaling with LAB luminance micro-sharpening and edge-preserving detail enhancement, strips all EXIF/XMP/PNG metadata, and exports both the **Avatar** and **Full-Body Mascot** into `exports/`.

### Setup & Run

```bash
pip install -r requirements.txt
python3 0xmcrdev.py
```

You can also pass any custom image file to export it in the same clean 4K & web formats:

```bash
python3 0xmcrdev.py path/to/your_image.png
```

---

## Brand Color Palette

| Role | Dark Mode | Light / Invoice Mode |
| --- | --- | --- |
| **Background** | `#050A16` – `#10203E` | `#FFFFFF` / `#F8FAFC` |
| **Primary Gold** | `#E2B96F` | `#B8862D` |
| **Secondary Gold** | `#B5893D` | `#8A611C` |
| **Electric Cyan** | `#38BDF8` | `#0284C7` |
| **Plumage / Slate** | `#162238` | `#0F172A` |

---

## License

Custom Proprietary Brand License — All Rights Reserved © [Maheshwar Chandra Roy (@0xmcrdev)](https://x.com/0xmcrdev). See [LICENSE](./LICENSE) for terms.
