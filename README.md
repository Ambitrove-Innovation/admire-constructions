
## 🏗️ Architecture Changes

### Before (Monolithic)

```
src/
├── App.tsx (manual state-based routing)
├── main.tsx
├── pages/  (all pages in one folder)
│   ├── Home.tsx
│   ├── Services.tsx
│   ├── Gallery.tsx
│   ├── Support.tsx
│   └── Contact.tsx
└── components/
    └── Layout.tsx
```

### After (Feature-Based with React Router)

```
src/
├── app/
│   ├── App.tsx (RouterProvider wrapper)
│   └── routes.tsx (centralized route config)
├── features/
│   ├── home/pages/HomePage.tsx
│   ├── services/pages/ServicesPage.tsx
│   ├── gallery/pages/GalleryPage.tsx
│   ├── support/pages/SupportPage.tsx
│   └── contact/pages/ContactPage.tsx
├── shared/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── FloatingWhatsApp.tsx
│   │   ├── Layout.tsx
│   │   └── index.ts
│   ├── utils/
│   │   ├── cn.ts
│   │   └── index.ts
│   ├── pages/
│   │   └── NotFoundPage.tsx
│   ├── hooks/
│   ├── types/
│   └── pages/
└── main.tsx
```

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
