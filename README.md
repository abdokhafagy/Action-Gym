# 🏋️ Action Gym — Blazor WebAssembly Fitness Website

A modern, responsive, bilingual (English/Arabic) gym landing page built with **Blazor WebAssembly (.NET 9)** and **Bootstrap 5.3**. Features full RTL support, dark/light theme toggling, and smooth animations.

![.NET 9](https://img.shields.io/badge/.NET-9.0-512BD4?logo=dotnet)
![Blazor WASM](https://img.shields.io/badge/Blazor-WebAssembly-512BD4?logo=blazor)
![Bootstrap 5.3](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

---

## ✨ Features

- **Blazor WebAssembly** — fully client-side SPA, no server required
- **Bilingual (EN/AR)** — full localization with `.resx` resource files and dynamic RTL/LTR switching
- **Dark / Light Theme** — toggle with persistent `localStorage` preference
- **Responsive Design** — mobile-first layout using Bootstrap 5.3 grid & utilities
- **Smooth Animations** — AOS (Animate on Scroll) integration
- **PWA Ready** — includes `manifest.json` and service worker support
- **SEO Optimized** — structured data (JSON-LD), Open Graph, Twitter Cards, sitemap

## 📸 Sections

| Section | Description |
|---------|-------------|
| **Hero** | Full-screen background with CTA buttons |
| **About** | Gym highlights with icon cards |
| **Programs** | 6 training programs with bilingual cards |
| **Coaches** | Trainer profiles with social links |
| **Gallery** | Before/After transformation gallery with filter & modal |
| **Testimonials** | Carousel with member reviews |
| **Pricing** | 3-tier membership plans |
| **BMI Calculator** | Interactive calculator with personalized recommendations |
| **Contact** | Form with WhatsApp/Call buttons & opening hours |
| **Footer** | Quick links, contact info, social icons |

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| .NET 9 / Blazor WASM | Frontend framework |
| Bootstrap 5.3 | UI components & responsive grid |
| Bootstrap Icons | Icon library |
| AOS.js | Scroll animations |
| IStringLocalizer | .NET localization (resx files) |
| localStorage | Theme & language persistence |

## 🚀 Getting Started

### Prerequisites

- [.NET 9 SDK](https://dotnet.microsoft.com/download/dotnet/9.0)

### Run Locally

```bash
git clone https://github.com/<your-username>/ActionGym.git
cd ActionGym/ActionGym
dotnet run
```

The app will be available at `https://localhost:5001` (or the port shown in the terminal).

### Publish

```bash
dotnet publish -c Release
```

The output will be in `bin/Release/net9.0/publish/wwwroot/` — ready to deploy to any static hosting (GitHub Pages, Netlify, Azure Static Web Apps, etc.).

## 🌐 Localization

The app supports **English** and **Arabic** with full RTL layout:

- Resource files: `Resources/AppStrings.resx` (EN) and `Resources/AppStrings.ar.resx` (AR)
- Language preference is stored in `localStorage` and applied before the first render
- Bootstrap RTL CSS is dynamically loaded when Arabic is selected
- All UI text, labels, descriptions, and recommendations are fully localized

## 🎨 Theming

- Click the sun/moon icon in the navbar to toggle dark/light mode
- Uses Bootstrap 5.3 `data-bs-theme` attribute
- Preference persists across sessions via `localStorage`

## 📁 Project Structure

```
ActionGym/
├── Components/         # Reusable Razor components (Hero, About, Pricing, etc.)
├── Layout/             # MainLayout & NavMenu
├── Models/             # Data models (Program, Trainer, Pricing, etc.)
├── Pages/              # Routable pages (Home)
├── Resources/          # Localization .resx files (EN & AR)
├── Services/           # LanguageService, ThemeService
├── wwwroot/
│   ├── css/app.css     # Custom styles & responsive overrides
│   ├── js/site.js      # JS interop (theme, language, scroll, AOS)
│   └── images/         # Section images
├── Program.cs          # App entry point & service registration
└── ActionGym.csproj    # Project file
```

## 👤 Author

**Abdelrhman Khafagy**  
📧 abdelrhmankhafagyy@gmail.com

## 📄 License

This project is licensed under the MIT License.
