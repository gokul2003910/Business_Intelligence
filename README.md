# Aura Local Business BI Assistant (Task 2 Pipeline)

Aura is an end-to-end AI-powered growth audit and customer sentiment analytics workspace designed for local businesses. When a neighborhood store or custom health suite faces stagnant growth, identifying the root cause requires deeper insights than generic templates. Aura aggregates pasted Google Review transcripts, processes regional competitive digital positioning, audits recurring customer sentiment themes, and compiles a concrete, chronological business action plan targeting local operational turnarounds.

---

## 🚀 Key Features

* **Local Niche Presets**: Ready-to-go business profiles for three popular local industry clusters:
  1. **Cinnamon & Sage Bistro** (Casual Dining & Diner Cafe)
  2. **Volt Fitness Center** (Independent Athletics & Boutique Gym)
  3. **Aura Dental Suite** (Family Orthodontia & Cosmetic Dentistry)
* **Live Sentiment Matrix Auditor**: Evaluates average star configurations, maps sentiment distribution percentages (Positive vs. Indifferent vs. Complaints), and tracks customer satisfaction trends.
* **Auto-Extracted Core Themes**: Detects recurring keyword pillars (e.g., *Booking & Check-in Friction*, *Price Transparency*, *Quality & Vibe*) and calculates their total customer mention weight.
* **Competitor Intelligence Grid**: Compares local establishments side-by-side with recognized competitors, mapping visible digital strengths and structural weaknesses.
* **Chronological Prioritized Priorities**: Generates concrete step-by-step action roadmaps rated by Impact Weight and Timeframe, featuring fully persistent interactive checklists.
* **Robust Server-Side Proxy**: Employs deep server-side proxy routes to bypass client-side token leaks while maintaining a secure local fallback rules system.

---

## 🛠️ Technology Stack Used

### Frontend (Single-Screen Workspace)
* **React 19** with **Vite v6** for modern UI reactivity and extremely rapid hot reloads.
* **Tailwind CSS v4** for clean, responsive, and high-contrast structural styling.
* **Motion (`motion/react`)** for fluid tab-switching enters, feedback animations, and progress graphs.
* **Lucide React** for consistent, modern vector icons and diagnostic status badges.

### Backend (Secure Full-Stack Link)
* **Express** serving as a secure server-side API proxy route handler.
* **Google GenAI SDK (`@google/genai`)** for seamless, secure integration with the modern `gemini-3.5-flash` model.
* **tsx** for native TypeScript execution in developer spaces.
* **esbuild** to bundle the compiled backend server into a single, high-efficiency production executable (`dist/server.cjs`).

---

## 📂 Project Directory Structure

```text
/
├── server.ts                  # Secure Express backend with Gemini API proxy & logical fallback
├── package.json               # Full dependency lists & lifecycle scripts
├── metadata.json              # Platform metadata and environment capability overrides
├── vite.config.ts             # Vite server configurations 
├── .env.example               # Template for required environment variables
│
└── src/
    ├── main.tsx               # Main frontend entrypoint mount
    ├── App.tsx                # Multi-component viewport container & health status metrics
    ├── index.css              # Font declarations (Inter + JetBrains Mono) & Tailwind directives
    ├── types.ts               # Shared TypeScript schemas for business metadata & reports
    ├── data.ts                # Ready-to-use preloaded case study datasets
    │
    └── components/
        └── LocalBusinessAssistant.tsx  # Dynamic dashboard with presets, filters & analytical priority roadmaps
```

---

## 🔌 How to Install & Run the Project

Follow these instructions to configure and run the Local Business BI Assistant.

### 1. Install Dependencies
Install the required development and production dependencies:
```bash
npm install
```

### 2. Configure Your Secrets Environment
Create a `.env` file in the root directory (or use `.env.example` as a template) and define your Gemini key:
```env
# Root /.env
GEMINI_API_KEY=your_genai_api_key_here
```
> **Security Guard**: Never prefix secret keys with `VITE_` or store them directly in the frontend directory. The Express API route (`/api/analyze-business`) proxies queries securely to keep this key server-side.

### 3. Start Local Development Dev Server
Launch both the Vite compiler and the server-side proxy concurrently:
```bash
npm run dev
```
The application will boot at `http://localhost:3000`.

### 4. Build for Production Compilation
Compile the frontend code to static `/dist` HTML resources, and bundle the server into a standalone self-contained CommonJS helper:
```bash
npm run build
```

### 5. Running the Production Server
Start the compiled production bundle directly via Node.js on port 3000:
```bash
npm run start
```

### 6. Code Style Validation & Linting
Verify TypeScript compilation and type definitions:
```bash
npm run lint
```
