# Ajay CV Studio - Flexible Private CV Maker

A private, SaaS-style CV maker for your own use.

It is **not** a LaTeX compiler wrapper. It uses a modern Next.js + TypeScript app, renders the CV as clean HTML/CSS, and exports PDF through Playwright/Chromium. That means you do **not** need MiKTeX, TeX Live, Tectonic, latexmk, or pdflatex.

## What is new in this flexible version

- Every top contact item is optional and editable.
- Location, email, phone, LinkedIn, GitHub, Scholar, website, and custom contact rows can be added, removed, hidden, reordered, and renamed.
- Google Scholar is no longer forced into the CV. It is disabled by default.
- Section titles are editable separately in English and German.
- Built-in sections can be shown/hidden: Objective, Experience, Education, Skills, Languages.
- You can add custom sections such as Projects, Publications, Certifications, Awards, or Volunteering.
- Empty fields do not appear in the generated CV/PDF.

## Features

- Private local app, built like a small SaaS dashboard
- English and German CV switch
- Live A4 preview on the right
- Editable sections on the left
- One-click PDF download using Playwright
- Browser print / Save as PDF fallback
- Download HTML
- Local autosave in browser storage
- Export/import JSON backup
- Add, clone, delete, reorder experience, education, skill blocks, contact rows, custom sections, and bullet points
- Based on your latest English CV content, with German translated fields included

## Tech stack

- Next.js App Router
- React + TypeScript
- Tailwind CSS
- Playwright for PDF export
- LocalStorage for private browser-side drafts

## Windows + VS Code setup

### 1. Install Node.js

Install Node.js LTS from the official Node.js website.

Then check in VS Code terminal:

```powershell
node -v
npm -v
```

### 2. Open this folder in VS Code

Open the folder that contains `package.json`.

### 3. Install dependencies

```powershell
npm install
```

### 4. Install the PDF browser engine

```powershell
npm run pdf:install
```

This installs Chromium for Playwright. It is required for one-click PDF export.

### 5. Start the app

```powershell
npm run dev
```

Open:

```text
http://localhost:3000
```

## Fast Windows start

You can also double-click:

```text
start-windows.bat
```

It runs `npm install`, installs Chromium for PDF export, and starts the app.

## How to remove or change contact items

Open the **Profile** tab.

For any contact item:

- uncheck **Show this contact item** to hide it,
- click **Delete** to remove it completely,
- use **Add Contact** for a new custom row,
- change the icon/type using the dropdown,
- edit the display text separately for English and German,
- leave the URL empty for location/email/phone auto-linking.

## PDF export options

### Best option

Use **Download PDF** inside the app. This calls the local Next.js API route and creates a PDF using Playwright.

### Fallback option

Use **Print / Save PDF**. Your browser opens the CV, then choose:

```text
Destination: Save as PDF
Paper: A4
Margins: Default or None
Background graphics: On
```

## Important notes

- This is for personal/private use.
- Your data is stored locally in your browser unless you export JSON.
- No external AI API or cloud database is included.
- To make it truly online later, add authentication before deployment.
- This version uses a new browser storage key, so it starts fresh instead of loading the old fixed-contact version.

## Project structure

```text
app/
  api/pdf/route.ts        PDF generation route
  page.tsx                Main CV maker UI
  globals.css             Tailwind/global styles
lib/
  cvTypes.ts              TypeScript flexible CV data model
  defaultCv.ts            Your English/German base CV data
  renderCvHtml.ts         CV HTML + PDF CSS renderer
```
