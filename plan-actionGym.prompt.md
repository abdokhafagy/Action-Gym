# Action Gym — Blazor WASM Website Development Plan

**TL;DR**: Build a complete, production-ready gym website using **Blazor WebAssembly Standalone (.NET 8)** + **Bootstrap 5.3** (CDN). The site will be a single-page app with 9 sections, dark/light mode via Bootstrap's `data-bs-theme`, Arabic/English support via `.resx` + Bootstrap RTL CSS, AOS scroll animations, and a BMI calculator. All JS interop consolidated in one `site.js` file. Free stock images from Unsplash/Pexels with native lazy loading.

---

## Technical Stack

- **Framework**: .NET 8, Blazor WebAssembly Standalone
- **CSS Framework**: Bootstrap 5.3.8 (CDN)
- **Icons**: Bootstrap Icons
- **Fonts**: Poppins (English), Cairo (Arabic)
- **Animations**: AOS (Animate on Scroll) library
- **Localization**: .resx resource files + IStringLocalizer
- **Dark Mode**: Bootstrap 5.3 `data-bs-theme` attribute
- **RTL Support**: Bootstrap RTL CSS + dynamic swapping
- **Images**: Free stock from Unsplash/Pexels with native lazy loading

---

## Project Structure

```
ActionGym/
├── Layout/
│   ├── MainLayout.razor           # Root layout component
│   ├── MainLayout.razor.css       # Scoped CSS for layout
│   ├── NavMenu.razor              # Navigation component
│   └── NavMenu.razor.css          # Scoped CSS for nav
├── Pages/
│   └── Index.razor                # Single-page home with all sections
├── Components/                    # Reusable UI components
│   ├── HeroSection.razor
│   ├── AboutSection.razor
│   ├── ProgramsSection.razor
│   ├── ProgramCard.razor
│   ├── CoachesSection.razor
│   ├── TrainerCard.razor
│   ├── GallerySection.razor
│   ├── GalleryModal.razor
│   ├── TestimonialsSection.razor
│   ├── PricingSection.razor
│   ├── PricingCard.razor
│   ├── ContactSection.razor
│   ├── FooterSection.razor
│   ├── BMICalculator.razor
│   ├── ThemeToggle.razor
│   ├── LanguageSwitcher.razor
│   └── ScrollToTop.razor
├── Services/
│   ├── ThemeService.cs
│   └── LanguageService.cs
├── Models/
│   ├── TrainerModel.cs
│   ├── ProgramModel.cs
│   ├── TestimonialModel.cs
│   ├── PricingPlanModel.cs
│   ├── TransformationModel.cs
│   └── ContactFormModel.cs
├── Resources/
│   ├── AppStrings.resx            # English (default)
│   └── AppStrings.ar.resx         # Arabic
├── wwwroot/
│   ├── index.html                 # Root HTML page
│   ├── css/
│   │   └── app.css                # Custom global styles
│   ├── js/
│   │   └── site.js                # All JS interop
│   ├── images/
│   │   ├── hero/
│   │   ├── trainers/
│   │   ├── programs/
│   │   ├── gallery/
│   │   └── testimonials/
│   ├── sitemap.xml
│   ├── manifest.json
│   └── favicon.ico
├── _Imports.razor
├── App.razor
├── Program.cs
└── ActionGym.csproj
```

---

## Implementation Steps

### Step 0 — Project Scaffolding

1. Run `dotnet new blazorwasm -o ActionGym --framework net8.0` inside `c:\Users\hp\Desktop\Action Gym\`
2. Create the folder structure:
   - `Components/` — reusable UI components
   - `Models/` — data model classes
   - `Services/` — business logic services
   - `Resources/` — localization files
   - `wwwroot/css/` — custom styles
   - `wwwroot/js/` — JS interop
   - `wwwroot/images/` with subfolders: `hero/`, `trainers/`, `programs/`, `gallery/`, `testimonials/`

### Step 1 — Bootstrap 5.3 + CDN Integration

3. Edit `wwwroot/index.html`:
   - Add Bootstrap 5.3.8 CSS in `<head>` with id `bootstrap-css` (for RTL swap)
   - Add Bootstrap Icons CDN
   - Add Google Fonts: **Poppins** (EN) + **Cairo** (AR)
   - Add AOS CSS
   - Add anti-flash theme script inline in `<head>` (reads `localStorage` and sets `data-bs-theme` before paint)
   - Add Bootstrap JS bundle, AOS JS, and `site.js` before `</body>`
   - Set default `lang="en"` and `dir="ltr"` on `<html>`

### Step 2 — JS Interop Module (`wwwroot/js/site.js`)

4. Create a single JS file with namespaced functions:
   - **`themeManager`**:
     - `.get()` — returns current theme from `data-bs-theme` attribute
     - `.set(theme)` — sets `data-bs-theme` on `<html>` and stores in `localStorage`
     - `.getStored()` — reads from `localStorage`
     - `.getPreferred()` — reads system preference via `matchMedia`
   - **`languageManager`**:
     - `.set(lang, dir)` — sets `lang` and `dir` on `<html>`, swaps Bootstrap CSS href (LTR ↔ RTL), stores in `localStorage`
     - `.get()` — reads stored language from `localStorage`
   - **`scrollManager`**:
     - `.scrollToSection(id)` — smooth scroll to element by id
     - `.scrollToTop()` — smooth scroll to top
     - `.getScrollPosition()` — returns `window.scrollY`
     - `.onScroll(dotNetRef)` — registers scroll listener, calls .NET method
   - **`aosManager`**:
     - `.init()` — initializes AOS with configuration
     - `.refresh()` — refreshes AOS after dynamic content
   - **`bootstrapInterop`**:
     - `.showModal(id)` — programmatically shows Bootstrap modal
     - `.hideModal(id)` — programmatically hides Bootstrap modal

### Step 3 — Theme Service + Dark/Light Mode

5. Create `Services/ThemeService.cs`:
   - Injectable service wrapping `IJSRuntime` calls to `themeManager.*`
   - Methods: `GetThemeAsync()`, `SetThemeAsync(theme)`, `ToggleThemeAsync()`
   - Event: `ThemeChanged` for components to subscribe

6. Create `Components/ThemeToggle.razor`:
   - Sun/moon icon button using Bootstrap Icons (`bi-sun-fill` / `bi-moon-fill`)
   - Calls `ThemeService.ToggleThemeAsync()` on click
   - Updates icon based on current theme

7. Initialize theme on app startup in `MainLayout.razor`:
   - In `OnAfterRenderAsync(firstRender)`, call `ThemeService` to read stored preference or system preference

### Step 4 — Localization (AR/EN + RTL)

8. Add `builder.Services.AddLocalization()` in `Program.cs`

9. Create `Resources/AppStrings.resx` (EN) and `Resources/AppStrings.ar.resx` (AR):
   - Key-value pairs (~80-100 entries) covering:
     - Hero section: headline, subtitle, CTA buttons
     - About section: mission text, feature labels
     - Programs: program names, descriptions
     - Coaches: labels, specialties
     - Testimonials: labels
     - Pricing: plan names, features, period labels
     - Contact: form labels, placeholders, success message
     - BMI Calculator: labels, categories
     - Navigation: menu items
     - Footer: copyright, links

10. Create `Services/LanguageService.cs`:
    - Wraps `IJSRuntime` calls to `languageManager.*`
    - Triggers culture change + `NavigationManager.NavigateTo("/", forceLoad: true)` to reload app with new culture
    - Methods: `GetLanguageAsync()`, `SetLanguageAsync(lang)`

11. Create `Components/LanguageSwitcher.razor`:
    - Toggle button displaying current language (AR / EN)
    - Swaps culture and reloads page on click

12. Set `CultureInfo` in `Program.cs` on startup:
    - Read `localStorage` via JS interop to get saved language
    - Set `CultureInfo.DefaultThreadCurrentCulture` and `CultureInfo.DefaultThreadCurrentUICulture`

13. Inject `@inject IStringLocalizer<AppStrings> L` in all components:
    - Use `@L["key"]` for every text string

### Step 5 — Layout & Navigation

14. Create `Layout/MainLayout.razor`:
    - Semantic `<header>`, `<main>`, `<footer>` structure
    - Include `NavMenu`, `ThemeToggle`, `LanguageSwitcher`, and `ScrollToTop` components
    - Call `aosManager.init()` in `OnAfterRenderAsync(firstRender)`
    - Subscribe to theme changes if needed

15. Create `Layout/NavMenu.razor`:
    - Sticky top Bootstrap navbar (`navbar-expand-lg`, `fixed-top`)
    - Logo "Action Gym" on left (text + optional icon)
    - Nav links: Home, About, Programs, Coaches, Gallery, Testimonials, Pricing, Contact, BMI Calculator
    - Each link calls `scrollManager.scrollToSection(id)` on click
    - `ThemeToggle` + `LanguageSwitcher` on right side of navbar
    - Background becomes opaque on scroll (add class via scrollspy callback)
    - Mobile hamburger menu with Bootstrap collapse (uses `data-bs-toggle="collapse"`)
    - Active link highlighting via scrollspy

### Step 6 — Data Models

16. Create model classes in `Models/`:

**`TrainerModel.cs`**:
```csharp
public class TrainerModel
{
    public string Name { get; set; }
    public string NameAr { get; set; }
    public string Specialty { get; set; }
    public string SpecialtyAr { get; set; }
    public string ImageUrl { get; set; }
    public int YearsExperience { get; set; }
    public Dictionary<string, string> SocialLinks { get; set; } // e.g., "instagram": "https://..."
}
```

**`ProgramModel.cs`**:
```csharp
public class ProgramModel
{
    public string Name { get; set; }
    public string NameAr { get; set; }
    public string Description { get; set; }
    public string DescriptionAr { get; set; }
    public string Icon { get; set; } // Bootstrap icon class, e.g., "bi-lightning-fill"
    public string ImageUrl { get; set; }
}
```

**`TestimonialModel.cs`**:
```csharp
public class TestimonialModel
{
    public string ClientName { get; set; }
    public string ClientNameAr { get; set; }
    public string ImageUrl { get; set; }
    public string Feedback { get; set; }
    public string FeedbackAr { get; set; }
    public int Rating { get; set; } // 1-5
    public int SubscriptionMonths { get; set; }
}
```

**`PricingPlanModel.cs`**:
```csharp
public class PricingPlanModel
{
    public string Name { get; set; }
    public string NameAr { get; set; }
    public decimal Price { get; set; }
    public string Period { get; set; } // e.g., "month"
    public string PeriodAr { get; set; }
    public List<string> Features { get; set; }
    public List<string> FeaturesAr { get; set; }
    public bool IsPopular { get; set; }
    public string CtaText { get; set; }
    public string CtaTextAr { get; set; }
}
```

**`TransformationModel.cs`**:
```csharp
public enum TransformationCategory
{
    WeightLoss,
    MuscleGain,
    Strength
}

public class TransformationModel
{
    public string BeforeImageUrl { get; set; }
    public string AfterImageUrl { get; set; }
    public string ClientName { get; set; }
    public TransformationCategory Category { get; set; }
}
```

**`ContactFormModel.cs`**:
```csharp
using System.ComponentModel.DataAnnotations;

public class ContactFormModel
{
    [Required(ErrorMessage = "Name is required")]
    public string Name { get; set; }

    [Required(ErrorMessage = "Email is required")]
    [EmailAddress(ErrorMessage = "Invalid email address")]
    public string Email { get; set; }

    [Phone(ErrorMessage = "Invalid phone number")]
    public string Phone { get; set; }

    [Required(ErrorMessage = "Please select a fitness goal")]
    public string FitnessGoal { get; set; }
}
```

### Step 7 — Hero Section Component

17. Create `Components/HeroSection.razor`:
    - Full-viewport section (`min-vh-100`) with background image
    - Dark overlay gradient (via pseudo-element or Bootstrap utilities)
    - Centered content container with:
      - Animated headline: `@L["HeroTitle"]` ("Unleash Your Power at Action Gym")
      - Subtitle: `@L["HeroSubtitle"]`
      - Two CTA buttons:
        - Primary: `@L["StartFreeTrial"]` (solid `btn-primary`)
        - Secondary: `@L["JoinNow"]` (outline `btn-outline-light`)
    - AOS animations: `data-aos="fade-up"` with staggered `data-aos-delay`
    - Responsive text sizing: `display-1`, `fs-4`, etc.
    - Background image with `loading="eager"` (above fold)

### Step 8 — About Section Component

18. Create `Components/AboutSection.razor`:
    - Section with id `about` for navigation anchor
    - Two-column layout using Bootstrap grid (`row`):
      - Left: content (heading, paragraph, feature grid)
      - Right: gym interior image
    - Feature icons in 2x2 grid:
      - Certified Trainers (bi-award-fill)
      - Modern Equipment (bi-gear-fill)
      - Flexible Memberships (bi-calendar-check-fill)
      - Motivational Environment (bi-heart-fill)
    - Each feature: icon + localized label
    - AOS animations: `fade-right` for content, `fade-left` for image
    - Image uses `img-fluid rounded shadow` classes with `loading="lazy"`

### Step 9 — Programs & Services Section

19. Create `Components/ProgramsSection.razor` + `Components/ProgramCard.razor`:
    - Section with id `programs`
    - Section heading + subtitle (localized)
    - Responsive grid: `row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4`
    - 6 program cards:
      1. Bodybuilding (bi-trophy-fill)
      2. Fat Loss Program (bi-fire)
      3. CrossFit (bi-lightning-fill)
      4. Personal Training (bi-person-check-fill)
      5. Boxing / MMA (bi-shield-fill-exclamation)
      6. Yoga & Stretching (bi-circle-half)
    - Each `ProgramCard.razor` component:
      - Bootstrap card with hover effect class
      - Icon at top (large, colored)
      - Program name (localized)
      - Short description (localized)
      - "Learn More" link/button
    - CSS hover effect: `.card-hover` with `transform: translateY(-10px)` and elevated `box-shadow`
    - AOS animations: `data-aos="fade-up"` with `data-aos-delay="0"`, `data-aos-delay="100"`, etc.

### Step 10 — Coaches Section

20. Create `Components/CoachesSection.razor` + `Components/TrainerCard.razor`:
    - Section with id `coaches`
    - Section heading + subtitle
    - Responsive grid: `row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4`
    - 4 trainer cards with data from `List<TrainerModel>` (hardcoded or loaded)
    - Each `TrainerCard.razor`:
      - Circular image (`rounded-circle`) with border
      - Trainer name
      - Specialty badge (Bootstrap badge)
      - Years of experience text
      - Social icons row (Instagram, Twitter, LinkedIn) — only show if links exist
    - Card hover effect: image zoom-in using CSS transform, social icons slide up from bottom
    - AOS animation: `data-aos="zoom-in"` with staggered delays
    - Purpose: Build trust and credibility

### Step 11 — Transformation Gallery

21. Create `Components/GallerySection.razor` + `Components/GalleryModal.razor`:
    - Section with id `gallery`
    - Section heading + subtitle
    - Filter button group at top:
      - Buttons: All, Weight Loss, Muscle Gain, Strength Training
      - Active button has `btn-primary`, others `btn-outline-primary`
      - Click event filters list and re-renders
    - Responsive grid: `row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4`
    - Display filtered `List<TransformationModel>`
    - Each item:
      - Before/After image pair (side-by-side or with slider overlay)
      - Click triggers modal via `@onclick` → calls `bootstrapInterop.showModal(id)`
    - `GalleryModal.razor`:
      - Bootstrap modal component
      - Shows larger before/after images
      - Client name + category badge
      - Close button
    - After filtering, call `aosManager.refresh()` to re-trigger AOS for new items
    - AOS animation: `data-aos="flip-left"`

### Step 12 — Testimonials Section

22. Create `Components/TestimonialsSection.razor`:
    - Section with id `testimonials`
    - Section heading + subtitle
    - Bootstrap Carousel (`<div class="carousel slide" id="testimonialsCarousel">`)
    - Carousel indicators (dots at bottom)
    - Each slide renders a `TestimonialModel`:
      - Centered layout
      - Client circular photo at top (150x150)
      - Feedback text in blockquote style
      - Star rating (5 `bi-star-fill` icons, filled based on rating value)
      - "Member for X months" badge
    - Carousel controls: prev/next arrows (`carousel-control-prev`, `carousel-control-next`)
    - Auto-slide every 5 seconds via `data-bs-ride="carousel"` and `data-bs-interval="5000"`
    - No extra JS needed — Bootstrap handles it declaratively
    - AOS animation on section: `data-aos="fade-up"`

### Step 13 — Pricing Plans Section

23. Create `Components/PricingSection.razor` + `Components/PricingCard.razor`:
    - Section with id `pricing`
    - Section heading + subtitle
    - Three pricing cards: Basic, Pro, Elite
    - Layout: `row row-cols-1 row-cols-md-3 g-4`
    - Pro card is **highlighted**:
      - "Most Popular" badge at top
      - `border-primary` and `shadow-lg`
      - Slightly larger with CSS `transform: scale(1.05)` on desktop
    - Each `PricingCard.razor`:
      - Plan name (localized)
      - Price + period (e.g., "$49 / month")
      - Features list with checkmarks (`bi-check-circle-fill` icons)
      - CTA button: `@L["JoinNow"]` (full-width `btn-primary` or `btn-outline-primary`)
    - Card hover effect: elevation increase
    - AOS animation: `data-aos="fade-up"` with staggered delays

### Step 14 — Contact Section

24. Create `Components/ContactSection.razor`:
    - Section with id `contact`
    - Section heading + subtitle
    - Two-column layout:
      - **Left**: Contact form
      - **Right**: Contact info + map
    - **Contact Form**:
      - Use `<EditForm Model="@contactForm" OnValidSubmit="HandleSubmit">`
      - Fields (with `<InputText>`, `<InputSelect>`):
        - Name (required)
        - Email (email validation)
        - Phone
        - Fitness Goal (dropdown: Weight Loss, Muscle Gain, Strength, General Fitness, Other)
      - `<ValidationSummary />` to show errors
      - Submit button with loading spinner state (`@if (isSubmitting)`)
      - On submit: show Bootstrap alert with success message (`@L["MessageSent"]`)
    - **Contact Info**:
      - WhatsApp button: `<a href="https://wa.me/XXXXXXXXXXX" class="btn btn-success">` with `bi-whatsapp` icon
      - Call button: `<a href="tel:+XXXXXXXXXXX" class="btn btn-primary">` with `bi-telephone-fill` icon
      - Gym address with `bi-geo-alt-fill` icon
      - Email with `bi-envelope-fill` icon
    - **Embedded Map**:
      - Google Maps iframe (placeholder or real location)
      - Responsive iframe: `ratio ratio-16x9` wrapper
    - AOS animation: form `fade-right`, info `fade-left`

### Step 15 — Footer Component

25. Create `Components/FooterSection.razor`:
    - Dark background: `bg-dark text-light` with `py-5`
    - Three-column layout using Bootstrap grid:
      - **Column 1**: About/Logo
        - "Action Gym" logo text
        - Short tagline
        - Social icons (large, circular): Facebook, Instagram, Twitter/X, YouTube, TikTok
      - **Column 2**: Quick Links
        - Navigation links (Home, About, Programs, Coaches, etc.)
        - Each link calls `scrollManager.scrollToSection(id)`
      - **Column 3**: Contact Info
        - Address with icon
        - Phone with icon
        - Email with icon
        - Opening hours (optional)
    - Divider line (`<hr>`)
    - Copyright row: `© Action Gym 2026. @L["AllRightsReserved"]`
    - Back-to-top button can be integrated here or separate component

### Step 16 — Scroll-to-Top Button

26. Create `Components/ScrollToTop.razor`:
    - Fixed-position button (`position-fixed`, `bottom-0`, `end-0` with margin)
    - Initially hidden (`opacity: 0`, `visibility: hidden`)
    - Shows when scroll position > 300px:
      - In `OnAfterRenderAsync`, register scroll listener via `scrollManager.onScroll(DotNetObjectReference)`
      - JS calls back to update `isVisible` state
      - CSS transition for smooth fade-in/out
    - Button click: calls `scrollManager.scrollToTop()`
    - Icon: `bi-arrow-up-circle-fill` (large, primary color)
    - Circular button with shadow

### Step 17 — BMI Calculator

27. Create `Components/BMICalculator.razor`:
    - Section with id `bmi-calculator`
    - Card-based UI centered on page
    - Section heading + subtitle
    - **Input Form**:
      - Weight input (kg) with `@bind`
      - Height input (cm) with `@bind`
      - Optional unit toggle: Metric (kg/cm) vs Imperial (lbs/in)
      - Calculate button
    - **Calculation Logic**:
      - BMI formula: `BMI = weight_kg / (height_m * height_m)`
      - Convert imperial if needed
    - **Result Display** (shown after calculation):
      - BMI value (e.g., "24.3")
      - Category name: Underweight / Normal / Overweight / Obese
      - Color-coded Bootstrap alert (`alert-info`, `alert-success`, `alert-warning`, `alert-danger`)
      - Progress bar visualization (Bootstrap `progress` component filled to BMI percentage)
      - Recommended program link based on category (e.g., "Normal" → "Try our Strength Training")
    - All labels and messages localized via `@L["..."]`
    - AOS animation: `data-aos="zoom-in"`

### Step 18 — Index Page Assembly

28. Create `Pages/Index.razor`:
    - `@page "/"`
    - Single-page layout rendering all section components in order
    - `<PageTitle>@L["SiteTitle"] - Action Gym</PageTitle>`
    - `<HeadContent>`:
      - Meta description
      - Open Graph tags
      - Twitter Card tags
    - Section components wrapped in semantic HTML:
      ```html
      <HeroSection />
      <section id="about">
          <AboutSection />
      </section>
      <section id="programs">
          <ProgramsSection />
      </section>
      <section id="coaches">
          <CoachesSection />
      </section>
      <section id="gallery">
          <GallerySection />
      </section>
      <section id="testimonials">
          <TestimonialsSection />
      </section>
      <section id="pricing">
          <PricingSection />
      </section>
      <section id="bmi">
          <BMICalculator />
      </section>
      <section id="contact">
          <ContactSection />
      </section>
      ```
    - Each section has unique `id` attribute for navigation/scrollspy
    - Add spacing utilities between sections as needed

### Step 19 — Custom CSS (`wwwroot/css/app.css`)

29. Write global custom styles:
    - **CSS Variables** (custom brand colors):
      ```css
      :root {
          --gym-primary: #ff4500; /* Energetic orange-red */
          --gym-secondary: #1a1a1a; /* Dark charcoal */
          --gym-accent: #ffd700; /* Gold */
          --gym-light: #f8f9fa;
          --gym-dark: #0d0d0d;
      }
      ```
    - **Typography**:
      ```css
      body { font-family: 'Poppins', sans-serif; }
      [lang="ar"] { font-family: 'Cairo', sans-serif; }
      ```
    - **Card Hover Effects**:
      ```css
      .card-hover {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
      }
      .card-hover:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.2);
      }
      ```
    - **Hero Section**:
      ```css
      .hero-section {
          position: relative;
          background-size: cover;
          background-position: center;
      }
      .hero-section::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: linear-gradient(135deg, rgba(255,69,0,0.8), rgba(0,0,0,0.8));
      }
      ```
    - **Navbar Scroll Effect**:
      ```css
      .navbar-scrolled {
          background-color: rgba(0,0,0,0.95) !important;
          backdrop-filter: blur(10px);
      }
      ```
    - **Section Spacing**:
      ```css
      section { padding: 80px 0; }
      @media (max-width: 768px) {
          section { padding: 60px 0; }
      }
      ```
    - **Smooth Scroll**:
      ```css
      html { scroll-behavior: smooth; }
      ```
    - **Custom Scrollbar** (optional):
      ```css
      ::-webkit-scrollbar { width: 10px; }
      ::-webkit-scrollbar-track { background: var(--bs-body-bg); }
      ::-webkit-scrollbar-thumb { background: var(--gym-primary); }
      ```
    - **RTL-specific overrides**:
      ```css
      [dir="rtl"] .card-hover:hover {
          /* Adjust any asymmetric effects */
      }
      ```
    - **Dark Mode Custom Overrides**:
      ```css
      [data-bs-theme="dark"] {
          --gym-light: #0d0d0d;
          --gym-dark: #f8f9fa;
      }
      ```
    - **Animation Classes**:
      ```css
      .fade-in { animation: fadeIn 1s ease-in; }
      @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
      }
      ```

### Step 20 — Stock Images

30. Download and organize free stock images in `wwwroot/images/`:
    - **Hero**: `hero/gym-hero.jpg` (1920x1080, dark gym with equipment)
    - **About/Interior**: `about/interior-1.jpg`, `interior-2.jpg`, `interior-3.jpg` (modern gym shots)
    - **Trainers**: `trainers/trainer-1.jpg`, `trainer-2.jpg`, `trainer-3.jpg`, `trainer-4.jpg` (diverse portraits)
    - **Programs**: `programs/bodybuilding.jpg`, `fatloss.jpg`, `crossfit.jpg`, `personal.jpg`, `boxing.jpg`, `yoga.jpg`
    - **Gallery**: `gallery/before-1.jpg`, `after-1.jpg`, `before-2.jpg`, `after-2.jpg`, etc. (3 pairs minimum)
    - **Testimonials**: `testimonials/client-1.jpg`, `client-2.jpg`, etc. (4-6 headshots)
    - All images optimized (compressed, WebP format preferred)
    - All `<img>` tags include:
      - `loading="lazy"` (except hero which is above fold)
      - Explicit `width` and `height` attributes to prevent CLS
      - Descriptive `alt` text for accessibility

### Step 21 — Program.cs Configuration

31. Configure services and startup logic in `Program.cs`:
    ```csharp
    var builder = WebAssemblyHostBuilder.CreateDefault(args);
    
    builder.RootComponents.Add<App>("#app");
    builder.RootComponents.Add<HeadOutlet>("head::after");
    
    // HTTP Client
    builder.Services.AddScoped(sp => new HttpClient 
    { 
        BaseAddress = new Uri(builder.HostEnvironment.BaseAddress) 
    });
    
    // Localization
    builder.Services.AddLocalization();
    
    // Custom Services
    builder.Services.AddScoped<ThemeService>();
    builder.Services.AddScoped<LanguageService>();
    
    var host = builder.Build();
    
    // Set culture from localStorage
    var js = host.Services.GetRequiredService<IJSRuntime>();
    var lang = await js.InvokeAsync<string>("languageManager.get");
    var culture = new CultureInfo(lang ?? "en");
    CultureInfo.DefaultThreadCurrentCulture = culture;
    CultureInfo.DefaultThreadCurrentUICulture = culture;
    
    await host.RunAsync();
    ```

### Step 22 — Final Polish

32. Add additional files and configurations:
    - **`wwwroot/sitemap.xml`**:
      ```xml
      <?xml version="1.0" encoding="UTF-8"?>
      <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
          <url>
              <loc>https://actiongym.com/</loc>
              <priority>1.0</priority>
          </url>
          <url>
              <loc>https://actiongym.com/#about</loc>
              <priority>0.8</priority>
          </url>
          <!-- Add all section anchors -->
      </urlset>
      ```
    
    - **JSON-LD Structured Data in `index.html`**:
      ```html
      <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "HealthAndBeautyBusiness",
        "name": "Action Gym",
        "image": "/images/hero/gym-hero.jpg",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "123 Fitness Street",
          "addressLocality": "City",
          "addressCountry": "Country"
        },
        "telephone": "+1234567890",
        "priceRange": "$$"
      }
      </script>
      ```
    
    - **`wwwroot/manifest.json`** (for PWA readiness):
      ```json
      {
        "name": "Action Gym",
        "short_name": "ActionGym",
        "start_url": "/",
        "display": "standalone",
        "theme_color": "#ff4500",
        "background_color": "#1a1a1a",
        "icons": [
          {
            "src": "/favicon.ico",
            "sizes": "64x64",
            "type": "image/x-icon"
          }
        ]
      }
      ```
    
    - **Meta Tags in `index.html`**:
      ```html
      <meta name="description" content="Action Gym - Professional fitness training programs to transform your body and lifestyle">
      <meta property="og:title" content="Action Gym - Unleash Your Power">
      <meta property="og:description" content="World-class gym with certified trainers, modern equipment, and flexible memberships">
      <meta property="og:image" content="/images/hero/gym-hero.jpg">
      <meta property="og:type" content="website">
      <meta name="twitter:card" content="summary_large_image">
      ```

33. **Testing Checklist**:
    - Build: `dotnet build` → zero errors
    - Run: `dotnet run` → loads at `https://localhost:5001`
    - Responsive: Test at 375px (mobile), 768px (tablet), 1440px (desktop)
    - Dark Mode: Toggle switches all components, persists on reload
    - Language: EN → AR switches text and layout (RTL), persists on reload
    - Animations: Scroll through page → AOS animations trigger, hover effects work
    - Gallery Modal: Click transformation image → modal opens
    - Carousel: Auto-slides testimonials, prev/next work
    - Contact Form: Validation works, success message displays
    - BMI Calculator: Correct BMI calculation and category display
    - Navigation: All nav links scroll smoothly to sections
    - Back-to-Top: Button appears after scrolling, returns to top smoothly
    - SEO: Check page title, meta tags, semantic HTML
    - Performance: Lazy loading works, no layout shift (CLS)

---

## Key Decisions

- **Single Page vs Multi-Page**: Single page with section anchors — better for portfolio gym sites, smoother UX, simpler navigation
- **Localization**: `.resx` + `IStringLocalizer` (official .NET approach) — requires page reload on language switch, acceptable trade-off
- **RTL Strategy**: Bootstrap RTL CSS swap via JS (not both loaded) — keeps bundle smaller, cleaner approach
- **Data Storage**: Hardcoded model lists in components — appropriate for static portfolio site, no backend/database needed
- **Animations**: AOS library via CDN — battle-tested, lightweight, declarative data-attribute API works well with Blazor
- **Bootstrap JS**: Use declarative `data-bs-*` attributes where possible (carousel, collapse), JS interop only for modals
- **Images**: Native lazy loading (`loading="lazy"`) — zero-dependency, performant, modern browser support
- **Theme System**: Bootstrap 5.3 `data-bs-theme` — cleanest approach, no custom dark mode CSS needed for Bootstrap components

---

## Verification

### Build Verification
```bash
cd "c:\Users\hp\Desktop\Action Gym\ActionGym"
dotnet build
# Expected: Build succeeded. 0 Warning(s). 0 Error(s).
```

### Run Verification
```bash
dotnet run
# Navigate to https://localhost:5001
# Expected: Site loads with hero section visible
```

### Responsive Design Testing
- **Mobile (375px)**: Single column layout, hamburger menu, stacked cards
- **Tablet (768px)**: 2-column grids, collapsible nav expands
- **Desktop (1440px)**: 3-4 column grids, full navigation visible

### Feature Testing
- [ ] Dark/Light mode toggle switches theme across all components
- [ ] Theme preference persists after page reload
- [ ] Language switcher changes EN ↔ AR and flips layout to LTR ↔ RTL
- [ ] Language preference persists after page reload
- [ ] All navigation links smooth scroll to correct sections
- [ ] Scrollspy highlights active nav link as user scrolls
- [ ] Navbar background becomes opaque on scroll
- [ ] AOS animations trigger when sections enter viewport
- [ ] Card hover effects work (elevation, transform)
- [ ] Transformation gallery filters update displayed images
- [ ] Clicking gallery image opens modal with larger view
- [ ] Testimonials carousel auto-slides every 5 seconds
- [ ] Contact form validates required fields
- [ ] Contact form shows success message on submit
- [ ] BMI calculator computes correct BMI value and category
- [ ] Back-to-top button appears after scrolling 300px
- [ ] Back-to-top button smoothly scrolls to top on click
- [ ] All images lazy load (except hero)
- [ ] No Cumulative Layout Shift (CLS) — images have width/height

### Accessibility Testing
- [ ] All images have descriptive `alt` text
- [ ] Semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- [ ] Form labels properly associated with inputs
- [ ] Sufficient color contrast ratios (WCAG AA)
- [ ] Keyboard navigation works for all interactive elements
- [ ] Focus visible on tab navigation

### Performance Testing
- [ ] Lighthouse score: Performance > 90
- [ ] Lighthouse score: Accessibility > 90
- [ ] Lighthouse score: Best Practices > 90
- [ ] Lighthouse score: SEO > 90
- [ ] Images optimized and compressed
- [ ] WebP format used where supported

### SEO Verification
- [ ] Page title is set and changes per route (single page = one title)
- [ ] Meta description is present and descriptive
- [ ] Open Graph tags present for social sharing
- [ ] Structured data (JSON-LD) present
- [ ] Sitemap.xml accessible at `/sitemap.xml`
- [ ] Semantic HTML structure throughout

---

## Deliverables

1. **Complete Blazor WASM Project**:
   - Compiles without errors or warnings
   - All dependencies properly configured
   - Clean, maintainable code structure

2. **Professional UI/UX**:
   - Modern, bold fitness-focused design
   - Smooth animations and transitions
   - Responsive layout for all devices
   - Accessible and user-friendly

3. **Interactive Features**:
   - Dark/Light mode toggle with persistence
   - Arabic/English language switcher with RTL support
   - Smooth scrolling navigation
   - Modal gallery
   - Auto-sliding carousel
   - Form validation
   - BMI calculator

4. **SEO & Performance**:
   - Semantic HTML structure
   - Meta tags and Open Graph
   - Lazy loading images
   - Optimized assets
   - Fast load times

5. **Portfolio-Ready**:
   - Visually impressive
   - Feature-rich
   - Production-quality code
   - Fully documented
   - Ready to deploy and showcase on Mostaql

---

## Deployment Options

### Option 1: GitHub Pages (Recommended for static sites)
1. Build for production: `dotnet publish -c Release`
2. Add `.nojekyll` file to `bin/Release/net8.0/publish/wwwroot/`
3. Push to GitHub repository
4. Enable GitHub Pages in repository settings
5. Site live at `https://username.github.io/actiongym/`

### Option 2: Netlify
1. Build: `dotnet publish -c Release`
2. Drag `wwwroot` folder to Netlify drop zone
3. Configure redirects for SPA: `_redirects` file with `/* /index.html 200`
4. Instant deployment with custom domain support

### Option 3: Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Build: `dotnet publish -c Release`
3. Deploy: `vercel --prod` from `wwwroot` directory
4. Auto SSL, CDN, and custom domain

### Option 4: Azure Static Web Apps
1. Connect GitHub repository
2. Configure build: `dotnet publish -c Release`
3. Auto-deploy on push
4. Free tier available

---

## Future Enhancements (Optional)

- **Blog Section**: Add fitness articles/tips
- **Class Schedule**: Weekly timetable for group classes
- **Online Booking**: Integrate calendar for session booking
- **Member Portal**: Login system for members
- **Progress Tracker**: Members can log workouts, measurements
- **Video Library**: Exercise tutorials and demonstrations
- **Nutrition Guide**: Meal plans and recipes
- **Push Notifications**: Class reminders, promotions
- **Payment Integration**: Online membership purchase
- **Admin Dashboard**: Content management for gym staff

---

## Success Criteria

✅ **Fully Responsive**: Works flawlessly on mobile, tablet, desktop  
✅ **Dark/Light Mode**: Seamless theme switching with persistence  
✅ **Bilingual**: Complete Arabic and English support with RTL  
✅ **Animated**: Smooth, professional animations throughout  
✅ **Interactive**: All features functional (modal, carousel, calculator, form)  
✅ **SEO-Friendly**: Proper meta tags, semantic HTML, structured data  
✅ **Performant**: Fast load times, lazy loading, optimized assets  
✅ **Accessible**: WCAG AA compliant, keyboard navigable  
✅ **Production-Ready**: Clean code, no errors, deployable  
✅ **Portfolio-Quality**: Visually impressive, showcases skills  

---

**Project Timeline Estimate**: 3-5 days for full implementation and testing  
**Lines of Code Estimate**: ~3,500-4,500 lines (Razor + C# + CSS + JS)  
**File Count**: ~40-50 files (components, models, services, assets)

---

**End of Plan**
