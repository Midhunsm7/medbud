
<div align="center">

# 💊 MedBud

### Your personal healthcare companion.

A modern, full-stack healthcare management application designed to simplify medication schedules, medical appointments, and everyday health routines through intelligent reminder scheduling and background push notifications.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

**[Live Application](https://medbud-two.vercel.app/) · [Report a Bug](https://github.com/Midhunsm7/medbud/issues) · [Request a Feature](https://github.com/Midhunsm7/medbud/issues)**

</div>

---

## 📖 Overview

Managing multiple medications, remembering dosage timings, and keeping track of medical appointments can become overwhelming, especially for individuals with long-term health conditions and busy lifestyles.

**MedBud** addresses this challenge by bringing essential healthcare scheduling and reminder capabilities into a single, accessible digital platform.

Built using modern web technologies, MedBud combines cloud-backed data persistence, server-side notification scheduling, responsive interfaces, and Progressive Web App capabilities to help users stay consistent with their healthcare routines.

Unlike conventional browser-based reminder applications that depend primarily on active browser sessions, MedBud incorporates background push notification infrastructure designed to deliver reminders even when the application is not actively open, subject to device and browser support.

---

## ✨ Key Features

### 💊 Medication Management

- Create, modify, and delete medication reminders.
- Configure medication names, dosage information, and schedules.
- Support multiple reminder timings throughout the day.
- Manage medication routines through a centralized interface.
- Store healthcare schedules in a cloud-backed database.

### 📅 Appointment Management

- Create reminders for upcoming medical appointments.
- Organize doctor visits and consultation schedules.
- Receive appointment-related notifications.
- Manage medication and appointment reminders from a unified platform.

### 🔔 Intelligent Notification System

- Background push notification integration using OneSignal.
- Server-side scheduling of medication and appointment reminders.
- Automatic notification scheduling and cancellation.
- Browser-based notifications and in-app alerts.
- Audio alerts and configurable alarm sounds.
- Notification permission handling and fallback mechanisms.

### 📱 Progressive Web App

- Install MedBud directly from supported web browsers.
- Mobile-first, responsive user interface.
- Service worker integration.
- App-like experience without requiring an app store download.
- Background notification support on compatible devices.

### 👤 User Accounts & Personalization

- Account registration and authentication workflows.
- User profiles and preference management.
- Session management.
- Configurable notification preferences.
- Personalized healthcare scheduling.

### 🎨 Modern User Experience

- Responsive layouts across mobile, tablet, and desktop.
- Reusable UI components.
- Smooth animations and interface transitions.
- Form validation and contextual feedback.
- Accessible and intuitive navigation.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| Frontend | Next.js 15, React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| UI Components | Radix UI, Lucide React |
| Animations | Framer Motion |
| Backend | Next.js API Routes |
| Database | PostgreSQL, Supabase |
| Authentication | Supabase Auth, Custom Authentication Workflows |
| State Management | Zustand |
| Form Management | React Hook Form |
| Validation | Zod |
| Data Visualization | Recharts |
| Data Tables | TanStack Table |
| Push Notifications | OneSignal, Web Push API |
| Serverless Functions | Supabase Edge Functions |
| PWA | Service Workers, Web App Manifest |
| Deployment | Vercel |
| Code Quality | ESLint, TypeScript |

---

## 🏗️ System Architecture

MedBud follows a full-stack architecture that separates the user interface, application logic, database operations, and notification delivery.

```mermaid
flowchart TD
    U[User] --> PWA[Progressive Web App]
    PWA --> UI[Next.js and React]
    UI --> API[Next.js API Routes]
    API --> AUTH[Authentication Layer]
    API --> DB[(Supabase PostgreSQL)]
    API --> NS[Notification Scheduling]
    EF[Supabase Edge Functions] --> DB
    EF --> OS[OneSignal]
    NS --> OS
    OS --> SW[Service Worker]
    SW --> PN[Device Push Notification]
    PN --> U
```

### Architectural Components

| Component | Responsibility |
| :--- | :--- |
| Client Application | User interface and healthcare schedule management |
| API Layer | Request handling and application business logic |
| Authentication Layer | User identity and session management |
| Database | Persistent storage of application records |
| Notification Engine | Scheduling and delivery of healthcare reminders |
| Edge Functions | Server-side background reminder processing |
| Service Workers | Web push notification handling and PWA functionality |

---

## 🔄 How MedBud Works

```mermaid
sequenceDiagram
    actor User
    participant App as MedBud
    participant API as Backend API
    participant DB as Supabase
    participant Push as Notification Service
    participant Device as User Device

    User->>App: Create a reminder
    App->>API: Submit reminder details
    API->>DB: Store reminder
    API->>Push: Schedule notification
    API-->>App: Confirm reminder creation
    Push-->>Device: Deliver scheduled notification
    Device-->>User: Display reminder
```

1. The user creates a medication or appointment reminder.
2. Reminder details are processed by the application's backend.
3. The schedule is stored in the Supabase database.
4. The notification infrastructure processes the scheduled reminder.
5. A notification is delivered to the user's subscribed device.
6. The user can manage or update reminders through the application.

Notification delivery depends on browser compatibility, network availability, permissions, and operating system restrictions.

---

## 📂 Project Structure

```text
medbud/
│
├── public/                         # Static assets and service workers
├── src/                            # Application source code
│
├── supabase/
│   └── functions/
│       └── send-reminders/          # Background reminder function
│
├── database-setup-complete.sql      # Database setup
├── database-migration.sql          # Schema migrations
├── database-appointment-fields.sql # Appointment-related schema
├── database-alarm-sounds.sql       # Alarm sound configuration
│
├── SUPABASE_SETUP.md               # Supabase configuration
├── PWA_SETUP_GUIDE.md              # PWA implementation guide
├── NOTIFICATION_SETUP_GUIDE.md     # Notification configuration
├── BACKGROUND_NOTIFICATIONS_GUIDE.md
├── ONESIGNAL_SETUP_COMPLETE.md
│
├── next.config.ts                  # Next.js configuration
├── components.json                 # UI component configuration
├── eslint.config.mjs               # Linting configuration
├── postcss.config.mjs              # PostCSS configuration
├── tsconfig.json                   # TypeScript configuration
├── package.json                    # Dependencies and scripts
├── CODE_OF_CONDUCT.md
├── LICENSE
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Before setting up MedBud locally, ensure that you have:

- Node.js 20 or later
- npm
- Git
- A Supabase account
- A OneSignal account for push notifications

### 1. Clone the repository

```bash
git clone https://github.com/Midhunsm7/medbud.git
cd medbud
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure environment variables

Create a `.env.local` file in the project root.

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# OneSignal Configuration
NEXT_PUBLIC_ONESIGNAL_APP_ID=your_onesignal_app_id
ONESIGNAL_REST_API_KEY=your_onesignal_rest_api_key

# Application Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Never commit `.env.local` or private API credentials to version control.

Depending on the authentication and notification implementation being configured, additional server-side secrets may be required. Refer to the corresponding setup guides.

### 4. Configure Supabase

1. Create a new project in the Supabase dashboard.
2. Open the SQL Editor.
3. Review the database setup scripts and migration files.
4. Apply the schema and relevant migrations.
5. Configure authentication and access policies.
6. Add the project URL and anonymous key to `.env.local`.

For detailed configuration, refer to the [Supabase Setup Guide](SUPABASE_SETUP.md).

> **Security Note:** Development-only authentication configurations and database scripts that disable Row Level Security must not be used in production.

### 5. Configure OneSignal

1. Create a OneSignal application.
2. Configure the Web Push platform.
3. Set the appropriate application origin.
4. Obtain the application ID and REST API key.
5. Add the credentials to `.env.local`.
6. Verify service worker registration.
7. Enable browser notification permissions.

Refer to the [OneSignal Setup Guide](ONESIGNAL_SETUP_COMPLETE.md) and [Background Notifications Guide](BACKGROUND_NOTIFICATIONS_GUIDE.md) for additional information.

### 6. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the development server |
| `npm run dev:mobile` | Expose the development server for local network testing |
| `npm run build` | Generate a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint checks |

### Mobile Development

To access MedBud from a mobile device connected to the same local network:

```bash
npm run dev:mobile
```

Open the development machine's local IP address on your mobile browser.

Some PWA and push notification features require HTTPS and may not work over a standard local network HTTP connection.

---

## 📱 Installing MedBud

MedBud can be installed as a Progressive Web App on compatible devices.

### Android

1. Open MedBud in a supported browser.
2. Open the browser menu.
3. Select **Install App** or **Add to Home Screen**.
4. Launch MedBud from the home screen.

### iOS

1. Open MedBud in Safari.
2. Tap the Share button.
3. Select **Add to Home Screen**.
4. Launch the installed application.
5. Enable notifications when prompted, if supported.

### Desktop

1. Open MedBud in Chrome or Edge.
2. Select the installation icon in the address bar, if available.
3. Confirm the installation.

---

## 🔒 Security and Privacy

Healthcare information is sensitive, and protecting user data is an essential consideration in MedBud's development.

Production deployments should follow these practices:

- Enforce authentication and authorization on protected operations.
- Enable and verify appropriate database Row Level Security policies.
- Store private API credentials exclusively on the server.
- Use HTTPS for application and notification communication.
- Validate incoming application data.
- Avoid exposing sensitive healthcare information in logs.
- Minimize personal information included in push notification payloads.
- Review session management and authentication implementations before deployment.

MedBud should not be considered compliant with any healthcare data protection standard without an independent security and compliance assessment.

---

## ☁️ Deployment

MedBud can be deployed using Vercel with Supabase providing the database and serverless backend infrastructure.

### Deploy to Vercel

1. Fork or clone this repository.
2. Sign in to Vercel.
3. Import the GitHub repository.
4. Configure the required environment variables.
5. Deploy the Next.js application.
6. Update Supabase authentication redirect URLs.
7. Configure the production origin in OneSignal.
8. Configure the background reminder function and scheduling mechanism.
9. Verify authentication, reminder creation, and notification delivery.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Midhunsm7/medbud)

### Live Application

🌐 **https://medbud-two.vercel.app/**

---

## 📚 Documentation

Additional technical documentation is available within the repository.

| Document | Description |
| :--- | :--- |
| [Supabase Setup](SUPABASE_SETUP.md) | Database and authentication configuration |
| [PWA Setup](PWA_SETUP_GUIDE.md) | Progressive Web App implementation |
| [Notification Setup](NOTIFICATION_SETUP_GUIDE.md) | Browser notification configuration |
| [Background Notifications](BACKGROUND_NOTIFICATIONS_GUIDE.md) | Background notification infrastructure |
| [OneSignal Integration](ONESIGNAL_SETUP_COMPLETE.md) | Push notification integration |
| [Mobile Testing](LOCAL_MOBILE_TESTING.md) | Local mobile development and testing |
| [Mobile Authentication](MOBILE_AUTH_SOLUTION.md) | Mobile authentication workflows |
| [Web Push Limitations](WEB_PUSH_NOTIFICATION_LIMITATIONS.md) | Browser and platform constraints |
| [Implementation Summary](IMPLEMENTATION_SUMMARY.md) | Technical implementation details |

---

## 🗺️ Roadmap

Potential future enhancements for MedBud include:

- [ ] Advanced medication adherence analytics.
- [ ] Daily, weekly, and monthly healthcare reports.
- [ ] Caregiver and family account management.
- [ ] Prescription image scanning and information extraction.
- [ ] Medication inventory and refill tracking.
- [ ] Multilingual accessibility.
- [ ] Calendar synchronization.
- [ ] Exportable medication history.
- [ ] Expanded offline functionality.
- [ ] Automated testing and CI/CD pipelines.
- [ ] Enhanced security and privacy controls.
- [ ] Native mobile application support.

---

## 🤝 Contributing

Contributions are welcome from developers interested in healthcare technology, accessibility, notification systems, and modern web application development.

### Contribution Workflow

1. Fork the repository.
2. Create a feature branch.

```bash
git checkout -b feature/your-feature
```

3. Implement your changes.
4. Run linting and verify the production build.

```bash
npm run lint
npm run build
```

5. Commit your changes.

```bash
git commit -m "feat: describe your changes"
```

6. Push the branch.

```bash
git push origin feature/your-feature
```

7. Open a pull request against the `main` branch.

Please follow the project's [Code of Conduct](CODE_OF_CONDUCT.md) and avoid including personal healthcare information, credentials, or sensitive data in issues and pull requests.

---

## ⚠️ Medical Disclaimer

MedBud is a healthcare organization and reminder tool. It is not intended to provide medical advice, diagnose conditions, prescribe medications, or replace professional healthcare services.

Users should follow instructions provided by qualified healthcare professionals and should not rely exclusively on automated notifications for time-critical medications or medical emergencies.

---

## 📄 License

This project is distributed under the MIT License.

See the [LICENSE](LICENSE) file for additional information.

---

## 👨‍💻 Maintainer

**Midhun SM**

Software Engineer | Full-Stack Developer

Passionate about building practical software solutions using modern web technologies, scalable backend systems, and thoughtful user experiences.

[![GitHub](https://img.shields.io/badge/GitHub-Midhunsm7-181717?style=for-the-badge&logo=github)](https://github.com/Midhunsm7)

---

<div align="center">

### Building technology for healthier everyday routines.

If you find MedBud useful, consider giving the repository a ⭐.

**Designed and developed with care.**

[Visit MedBud](https://medbud-two.vercel.app/)

</div>
