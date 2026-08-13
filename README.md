# Prompt Risk Checker 🛡️

A real-time, client-side security environment built to detect, inspect, and sanitize malicious LLM prompt injections and sensitive data exposure. 

Designed as a proactive defense mechanism, this tool simulates a Security Operations Center (SOC) dashboard. It acts as an interactive control matrix to enforce AI safety policies and governance *before* payloads reach external language models.

<img width="1371" height="979" alt="Screenshot 2026-08-13 130719" src="https://github.com/user-attachments/assets/4ee8925a-268e-44c1-a802-f38efe720c7b" />


---

## 🎯 Project Goals

As organizations rapidly integrate Generative AI into their IT/OT environments, the risk of data exfiltration and prompt injection (e.g., DAN attacks, system leaks) increases exponentially. 

This project was developed to bridge the gap between frontend engineering and cybersecurity governance. The goal is to provide a zero-latency, local-first sandbox that:
1. **Identifies** malicious intent using strict pattern matching.
2. **Quantifies** threat severity via a dynamic Risk Capacity scoring model.
3. **Mitigates** risk through automated data redaction and sanitization.
4. **Logs** security events for compliance auditing and continuous monitoring.

---

## ✨ Key Features

* **Real-Time Risk Engine:** Utilizes debounced keystroke analysis to evaluate prompt payloads instantly without server-side latency or API calls.
* **Dynamic Control Matrix:** Toggle individual security controls (Jailbreak Detection, PII Extraction, System Prompt Leaks) to test different organizational risk postures.
* **Live Payload Inspector:** Code-editor-style syntax highlighting isolates and identifies malicious strings with interactive severity tooltips.
* **Automated Sanitization:** A dedicated output layer automatically strips and masks flagged anomalies (e.g., swapping emails for `[REDACTED_PII]`) to enable safe downstream processing.
* **Immutable Audit Logging:** Tracks payload history, timestamps, and dynamic risk scores. Includes one-click exporting to a `.json` artifact for compliance record-keeping.

---

## 🛠️ Tech Stack

* **Framework:** [Next.js (App Router)](https://nextjs.org/) / React 18
* **Language:** [TypeScript](https://www.typescriptlang.org/) (Strict typing for interface structures and risk payloads)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/) (Custom SOC-themed dashboard UI)
* **Icons:** [Lucide React](https://lucide.dev/)
* **State Management & Performance:** Custom React Hooks (`useDebounce`, `useState`, `useEffect`) and LocalStorage API for persistence.

---

## 🚀 Getting Started

To run this sandbox locally on your machine:

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/ahmadsofian/Prompt-Risk-Checker.git](https://github.com/ahmadsofian/Prompt-Risk-Checker.git)


This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
