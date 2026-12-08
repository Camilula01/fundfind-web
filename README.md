# FundFind Web — AWS Amplify Edition

**FundFind** connects donors and volunteers with verified civil associations and foundations across **Guadalajara and Zapopan, Jalisco, Mexico**, supporting monetary donations, in-kind goods, and volunteering with instant PDF receipts and interactive location maps.

- **Live App (AWS Amplify):** https://fundfind-web.amplify.app/
- **Repository:** https://github.com/Camilula01/fundfind-web.git

## Key Features
- **Dual-Role Onboarding & Authentication:** Dynamic sign-up and login for **Donors** and **Verified Foundations** (with 12–13 character RFC validation and password rules).
- **Verified Foundation Directory:** Filter campaigns in Guadalajara and Zapopan by support category (monetary, in-kind items, volunteering).
- **Interactive Location Maps:** Embedded OpenStreetMap views for physical drop-off centers and foundation offices.
- **Instant PDF Receipts:** Client-side receipt generation using `jsPDF` upon completing a donation.
- **AWS Agent Toolkit Integration:** Configured with the official `aws/agent-toolkit-for-aws@aws-amplify` skill (`.agents/skills/aws-amplify`).

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS, Lucide React
- **PDF Generation:** jsPDF
- **Hosting & CI/CD:** AWS Amplify Hosting

## Local Setup
```bash
npm install
npm run dev
