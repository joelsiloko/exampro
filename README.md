# ExamPro - CBT Mock Examination Platform

A comprehensive Computer-Based Test (CBT) mock examination platform built with Next.js, MongoDB, and Google Gemini AI. Practice with real exam papers from JAMB, WAEC, and NECO with AI-powered question extraction.

## Features

✓ **Admin Dashboard**
  - Upload PDF/Word exam papers
  - AI automatically extracts questions (Gemini)
  - Edit and manage all questions
  - View detailed analytics and user statistics

✓ **Student Portal**
  - Browse exams by type, year, and subject
  - Timed exams (60 minutes) or practice mode
  - Real-time progress tracking
  - Save favorite questions
  - Add personal notes
  - View detailed results and explanations (premium)
  - Random paper for quick practice

✓ **Real CBT Experience**
  - Professional exam interface
  - Countdown timer with warnings
  - Question navigation
  - Progress indicator
  - Answer persistence

✓ **Analytics & Progress**
  - Student performance dashboard
  - Detailed score breakdown
  - Historical attempt tracking
  - Platform-wide analytics for admins

✓ **Responsive Design**
  - White/academic theme (professional blue accents)
  - Works perfectly on desktop and mobile
  - Fast and lightweight

✓ **Secure Authentication**
  - JWT-based sessions
  - Role-based access (admin/student)
  - Password hashing with bcrypt
  - Secure cookie handling

## Tech Stack

- **Frontend**: React 19, Next.js 16, Tailwind CSS v4
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose ODM
- **AI**: Google Gemini API for PDF question extraction
- **Authentication**: JWT with secure httpOnly cookies
- **Deployment**: Vercel-optimized

## Quick Start

### Prerequisites
- Node.js 18.17+
- MongoDB (Atlas free tier recommended)
- Google Gemini API key (free)

### Installation

1. **Clone repository**
   ```bash
   git clone <repo-url>
   cd cbt-exam-app
   npm install
   ```

2. **Set up MongoDB**
   - Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
   - Create free cluster
   - Get connection string

3. **Get Gemini API Key**
   - Visit [aistudio.google.com/app/apikeys](https://aistudio.google.com/app/apikeys)
   - Create new API key (free tier available)

4. **Configure environment**
   ```bash
   cat > .env.local << 'EOF'
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your-32-character-minimum-secret-key
   GEMINI_API_KEY=your_gemini_api_key
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   EOF
   ```

5. **Run development server**
   ```bash
   npm run dev
   ```

6. **Open browser**
   - Navigate to `http://localhost:3000`
   - Register as admin or student

### Test Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@exampro.com | AdminPassword123! |
| Student | student@exampro.com | StudentPassword123! |

Or create your own accounts via registration.

## How It Works

### For Admins
1. Upload exam paper (PDF or Word)
2. Gemini AI automatically extracts questions
3. Review and edit questions if needed
4. Exam is now available to students

### For Students
1. Select exam type (JAMB, WAEC, NECO)
2. Choose year and subject
3. Select timed or practice mode
4. Take exam and submit
5. View results and explanations
6. Save favorites and notes for later

## Project Structure

```
exampro/
├── app/
│   ├── api/                      # API endpoints
│   │   ├── auth/                 # Authentication
│   │   ├── admin/                # Admin endpoints
│   │   ├── exams/                # Exam endpoints
│   │   └── student/              # Student endpoints
│   ├── admin/                    # Admin pages
│   ├── student/                  # Student dashboard
│   ├── exam/[id]/                # Exam interface
│   ├── settings/                 # User settings
│   ├── login/                    # Login page
│   ├── register/                 # Registration
│   ├── page.tsx                  # Homepage
│   └── layout.tsx                # Root layout
├── components/
│   ├── admin/                    # Admin components
│   ├── exam/                     # Exam interface
│   ├── student/                  # Student components
│   ├── settings/                 # Settings page
│   └── ui/                       # UI components (shadcn)
├── lib/
│   ├── models/                   # MongoDB schemas
│   ├── gemini.ts                 # Gemini integration
│   ├── auth.ts                   # JWT & cookies
│   └── db.ts                     # DB connection
├── SETUP_GUIDE.md                # Detailed setup
├── DEPLOYMENT.md                 # Deploy to Vercel
├── .env.example                  # Environment template
└── package.json
```

## Key Features Explained

### AI Question Extraction
- Upload any exam paper (PDF or Word)
- Gemini automatically extracts questions and options
- Validates question format
- Admin can edit before publishing

### Real-Time Statistics
- Track number of exams taken
- Calculate average scores
- Monitor accuracy rates
- View study streaks

### Settings & User Control
- Update account preferences
- Manage notification settings
- Download personal data
- Logout from all sessions

### Admin Analytics
- Monitor total users (free vs premium)
- Track exam attempts
- View user signup trends
- Analyze overall platform performance

## Database Schema

### Key Collections
- **Users**: Accounts with authentication
- **ExamTypes**: JAMB, WAEC, NECO
- **Subjects**: Subject categories
- **ExamPapers**: Uploaded exams
- **Questions**: Individual questions with options
- **ExamAttempts**: Student exam results
- **Notes**: User-created study notes
- **Favorites**: Saved questions

## API Reference

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for complete API documentation.

## Deployment

### Deploy to Vercel (1 Click)

1. Push to GitHub
2. Import to Vercel dashboard
3. Add environment variables
4. Deploy

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed steps.

### Other Platforms
- Works on Railway, Render, Netlify Functions
- Requires Node.js 18+ support

## Performance

- Lightweight bundle (~200KB gzipped)
- Optimized database queries
- Cached exam listings
- Fast AI parsing with Gemini
- CDN-delivered static assets (Vercel)

## Security

- JWT authentication with 7-day expiry
- Password hashing (bcrypt)
- XSS protection
- CSRF protection via JWT
- MongoDB injection prevention
- Rate limiting on sensitive endpoints
- Secure HTTP-only cookies

## Troubleshooting

### Common Issues

**MongoDB Connection Error**
- Verify connection string
- Add IP to MongoDB whitelist
- Check database exists

**Gemini API Error**
- Verify API key is valid
- Check API is enabled
- Ensure free tier quota not exceeded

**Upload Fails**
- File must be PDF or Word
- Questions must have clear numbering
- Try smaller file first

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed troubleshooting.

## Roadmap

- [ ] Mobile app version
- [ ] Video explanations
- [ ] Adaptive difficulty
- [ ] Group study features
- [ ] Performance predictions
- [ ] Certificate generation

## Contributing

Contributions welcome! Please:
1. Fork repository
2. Create feature branch
3. Submit pull request

## License

MIT License - Free for personal and commercial use

## Support

- 📖 Read [SETUP_GUIDE.md](./SETUP_GUIDE.md) for setup help
- 🚀 See [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment
- 🐛 Check GitHub issues for common problems
- 💬 Open issue for bugs or feature requests

## Author

Built with ❤️ for exam preparation

---

**Ready to get started?** [Follow the setup guide →](./SETUP_GUIDE.md)
