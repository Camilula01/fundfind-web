# FundFind Web — Connecting Donors with Verified Foundations in Jalisco

**Category:** `#social-good`  
**Live App (AWS Amplify):** https://fundfind-web.amplify.app/  
**GitHub Repository:** https://github.com/Camilula01/fundfind-web.git  

## Overview
**FundFind** is a responsive web application built with React, Vite, Tailwind CSS, and deployed on **AWS Amplify Hosting** (Free Tier). Designed for the Guadalajara and Zapopan metropolitan area in Jalisco, Mexico, FundFind bridges the trust gap between everyday donors/volunteers and legally registered civil associations across three support channels: **monetary donations, in-kind supplies, and hands-on volunteering**.

## Key Features
- **Dual-Role Authentication & Onboarding:** Dynamic registration and sign-in for **Donors** and **Verified Foundations**, enforcing 12–13 character Mexican tax ID (RFC) validation and strong password rules.
- **Verified Foundation Directory & Filters:** Browse and filter active social campaigns in Guadalajara and Zapopan by cause and support type.
- **Interactive Location Maps:** Embedded OpenStreetMap views so donors can verify exact drop-off centers and organizational offices.
- **Instant PDF Donation Receipts:** Client-side receipt generation powered by `jsPDF` immediately after completing a contribution.
- **AWS Agent Toolkit Integration:** Built using the official `aws/agent-toolkit-for-aws@aws-amplify` skill installed in the workspace (`.agents/skills/aws-amplify`).

## Tech Stack
- **Frontend:** React 18, Vite, Tailwind CSS, Lucide Icons
- **Document Generation:** jsPDF
- **Cloud Hosting & CI/CD:** AWS Amplify Hosting (Free Tier)

## Run Locally
1. Clone the repository:
   ```bash
   git clone https://github.com/Camilula01/fundfind-web.git
   cd fundfind-web
2. Install dependencies:
   ```bash
   npm install
3. Start the development server:
    ```bash
    npm run dev
4. Open http://localhost:5173 in your browser.

Team:
Camila González Cañedo,
Carlos Alberto Serna Vargas,
Jorshua Kalep Guerrero Robles
