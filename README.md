# ExamPro - CBT Mock Examination Platform

A comprehensive Computer-Based Test (CBT) mock examination platform built with Next.js, MongoDB, and React. Practice with real exam papers from JAMB, WAEC, and NECO.

## Features

✓ **Admin Dashboard**: Upload and manage exam papers
✓ **Student Portal**: Browse, practice, and track exam progress
✓ **Real CBT Experience**: Timed exams with realistic interface
✓ **Progress Tracking**: Detailed performance analytics
✓ **Favorites & Notes**: Save questions and add personal notes
✓ **Premium Subscriptions**: Monthly and yearly plans via Korapay
✓ **Responsive Design**: Works on desktop and mobile
✓ **Secure Authentication**: JWT-based user authentication

## Tech Stack

- **Frontend**: React 19, Next.js 16, Tailwind CSS v4
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT with secure cookies
- **Payments**: Korapay API
- **Deployment**: Vercel-ready

## Quick Start

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd cbt-exam-app
   npm install
   ```

2. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open browser**
   Navigate to \`http://localhost:3000\`

## See SETUP_GUIDE.md for Detailed Instructions

For complete setup instructions, MongoDB configuration, Korapay integration, and troubleshooting, please refer to [SETUP_GUIDE.md](./SETUP_GUIDE.md).

## File Structure

```
├── app/                 # Next.js app directory
├── components/          # React components
├── lib/                 # Utilities and models
├── public/              # Static files
├── .env.example         # Environment template
└── SETUP_GUIDE.md       # Detailed setup instructions
```

## License

MIT License - Feel free to use for personal and commercial projects.
