# Codex instructions — Atlántico logo assets

1. Unzip this package into the project root.
2. Use `/images/brand/atlantico-logo-primary.png` for light backgrounds.
3. Use `/images/brand/atlantico-logo-white.png` for dark/graphite backgrounds.
4. Use `/images/brand/atlantico-logo-mark.png` for favicon, loader, small icon, decorative mark.
5. Keep `alt="Atlántico Autocentros"`.
6. Do not add a white background behind the logo.
7. Prefer `next/image` and keep `className="h-10 w-auto md:h-12"` in the header.
8. Use `/favicon.ico` in Next.js metadata/icons.

Recommended Next metadata:

```tsx
export const metadata = {
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};
```
