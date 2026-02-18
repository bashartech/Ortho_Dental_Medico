<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Orthodontics & Dental Care by Dr. Zaid Ali Shah

A professional, responsive dental care website built with React + Vite, featuring online appointment booking with EmailJS integration.

**Live App:** https://ai.studio/apps/temp/1

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Setup](#environment-setup)
- [EmailJS Configuration](#emailjs-configuration)
- [Running Locally](#running-locally)
- [Project Structure](#project-structure)
- [Deployment](#deployment)

---

## ✨ Features

- 🦷 Professional dental clinic website design
- 📱 Fully responsive (mobile-first)
- 📅 Online appointment booking form
- 📧 Email notifications via EmailJS
- 🎨 Brand-matched color scheme
- ⚡ Fast loading with Vite
- 🔒 Form validation
- 🌐 SEO optimized

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| React | Frontend framework |
| Vite | Build tool & dev server |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| EmailJS | Email notifications |
| Lucide React | Icons |

---

## 📦 Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** or **yarn**
- **EmailJS Account** (free tier available)
- **Gemini API Key** (for AI features)

---

## 🚀 Installation

1. **Clone or download the repository**

2. **Install dependencies:**
   ```bash
   npm install
   ```

---

## ⚙️ Environment Setup

Create a `.env.local` file in the root directory (or update existing):

```bash
# Gemini API Key
GEMINI_API_KEY=your_gemini_api_key_here

# EmailJS Configuration
VITE_EMAILJS_SERVICE_ID=your_service_id_here
VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
```

> **Note:** Never commit `.env.local` to version control. It's already in `.gitignore`.

---

## 📧 EmailJS Configuration

### Step 1: Create EmailJS Account
1. Go to [EmailJS](https://www.emailjs.com/)
2. Sign up for a free account

### Step 2: Add Email Service
1. Go to **Email Services** → **Add New Service**
2. Select your email provider (Gmail, Outlook, etc.)
3. Connect your account
4. Copy the **Service ID** (e.g., `service_xxxxx`)

### Step 3: Create Email Template
1. Go to **Email Templates** → **Create New Template**
2. Use the HTML template from [`temp.html`](temp.html) in this project
3. The template includes these variables:
   - `{{fullName}}` - Patient's full name
   - `{{phone}}` - Patient's phone number
   - `{{email}}` - Patient's email address
   - `{{preferredDate}}` - Requested appointment date
   - `{{service}}` - Selected dental service
   - `{{message}}` - Patient's message/concern
4. Save and copy the **Template ID** (e.g., `template_xxxxx`)

### Step 4: Get Public Key
1. Go to **Account** (click your name in top right)
2. Under **API Keys**, copy your **Public Key**

### Step 5: Update Environment Variables
Paste all three values into `.env.local`:
```env
VITE_EMAILJS_SERVICE_ID=service_ddt1qqw
VITE_EMAILJS_TEMPLATE_ID=template_fxv296q
VITE_EMAILJS_PUBLIC_KEY=your_complete_public_key
```

---

## 🏃 Running Locally

```bash
# Start development server
npm run dev
```

The app will be available at `http://localhost:5173` (or the port shown in terminal).

### Other Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

---

## 📁 Project Structure

```
Dental care/
├── components/          # Reusable UI components
│   ├── FloatingButtons.tsx
│   ├── Footer.tsx
│   └── Navbar.tsx
├── pages/               # Page components
│   ├── About.tsx
│   ├── Appointment.tsx  # Appointment form with EmailJS
│   └── ...
├── .env.local           # Environment variables (DO NOT COMMIT)
├── .env                 # Alternative env file
├── App.tsx              # Main app component
├── constants.tsx        # App constants & data
├── index.tsx            # Entry point
├── types.ts             # TypeScript types
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript config
├── temp.html            # EmailJS email template HTML
└── README.md            # This file
```

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Add environment variables in Vercel dashboard:
   - Go to Project Settings → Environment Variables
   - Add all variables from `.env.local`

### Other Hosting Options

- **Netlify:** Drag & drop `dist/` folder after `npm run build`
- **GitHub Pages:** Build and deploy via GitHub Actions
- **Any static host:** Upload contents of `dist/` folder

---

## 📝 Appointment Form Fields

The appointment form collects:

| Field | Required | Description |
|-------|----------|-------------|
| Full Name | ✅ | Patient's complete name |
| Phone Number | ✅ | Contact number (e.g., +92 300 1234567) |
| Email | ✅ | Valid email address |
| Preferred Date | ✅ | Desired appointment date |
| Service | ❌ | Dropdown of available services |
| Message | ❌ | Additional notes/concerns |

---

## 🔧 Troubleshooting

### EmailJS 400 Error
- Verify all environment variables are correct
- Ensure Public Key is complete (typically 20+ characters)
- Check Service ID and Template ID match your EmailJS dashboard
- Restart dev server after changing `.env.local`

### Build Errors
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Ensure TypeScript types are correct

---

## 📄 License

This project is for Orthodontics & Dental Care by Dr. Zaid Ali Shah.

---

## 🤝 Support

For issues or questions, please contact the development team.
