# ExamPro - CBT Mock Exam Platform Setup Guide

## Overview
ExamPro is a comprehensive Computer-Based Test (CBT) mock examination platform built with Next.js, MongoDB, and Google Gemini AI for automatic question extraction. This guide will help you set up and run the application.

## System Requirements
- Node.js 18.17 or later
- MongoDB database (local or MongoDB Atlas)
- Google Gemini API key (free tier available)

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
git clone <your-repo-url>
cd cbt-exam-app
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory and add the following variables:

```env
# MongoDB Connection (Use MongoDB Atlas for production)
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/cbt_exams

# JWT Secret (generate a secure random string - minimum 32 characters)
JWT_SECRET=your-super-secret-jwt-key-minimum-32-characters-long

# Google Gemini API Key (for PDF question extraction)
GEMINI_API_KEY=your-gemini-api-key-here

# Application URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Set Up MongoDB

#### Option A: MongoDB Atlas (Cloud - Recommended)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new project and cluster
4. Create a database user with strong password
5. Get your connection string: `mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>`
6. Add IP whitelist for your machine
7. Add your connection string to `.env.local`

#### Option B: Local MongoDB
1. Install MongoDB locally: [MongoDB Community Edition](https://docs.mongodb.com/manual/administration/install-community/)
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/cbt_exams`

### 4. Set Up Google Gemini API

1. Go to [Google AI Studio](https://aistudio.google.com/app/apikeys)
2. Click "Get API Key"
3. Create a new API key
4. Copy the key and add to `.env.local`:
   ```
   GEMINI_API_KEY=your_key_here
   ```

**Note**: Google Gemini free tier is very generous (60 requests per minute) and perfect for this application.

### 5. Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Default Test Accounts

### Admin Account
- Email: `admin@exampro.com`
- Password: `AdminPassword123!`

### Student Account
- Email: `student@exampro.com`
- Password: `StudentPassword123!`

## Key Features

### For Students
- **Browse Exams**: Filter by exam type (JAMB, WAEC, NECO), year, and subject
- **Take Exams**: Timed mode (60 min) or practice mode
- **Track Progress**: Real-time statistics and performance analytics
- **Favorites**: Save questions for later review
- **Notes**: Add personal notes to questions
- **Premium Features**: View answer explanations
- **Random Paper**: Practice with randomly selected exams

### For Admins
- **Upload Papers**: Upload PDF or Word exam papers
- **AI Question Extraction**: Automatic question parsing using Google Gemini
- **Manage Questions**: Edit extracted questions and add explanations
- **View Analytics**: User statistics, exam attempts, average scores
- **Quality Control**: Review and edit all questions before students access

## Project Structure

```
├── app/
│   ├── api/                   # API routes
│   ├── admin/                 # Admin dashboard
│   ├── student/               # Student dashboard
│   ├── exam/[id]/             # Exam taking interface
│   ├── settings/              # User settings
│   ├── login/                 # Login page
│   ├── register/              # Registration page
│   └── layout.tsx             # Root layout
├── components/
│   ├── admin/                 # Admin components
│   ├── student/               # Student components
│   ├── exam/                  # Exam interface components
│   └── settings/              # Settings components
├── lib/
│   ├── models/                # MongoDB schemas
│   ├── gemini.ts              # Gemini API integration
│   ├── auth.ts                # Authentication logic
│   └── db.ts                  # Database connection
├── SETUP_GUIDE.md             # This file
├── DEPLOYMENT.md              # Deployment instructions
└── package.json               # Dependencies
```

## Database Models

- **User**: Student and admin accounts with JWT authentication
- **ExamType**: JAMB, WAEC, NECO exam types
- **Subject**: Subject categories (English, Mathematics, Physics, etc.)
- **ExamPaper**: Uploaded exam papers with question count
- **Question**: Individual questions with options and correct answer
- **ExamAttempt**: Records of completed exams with scores
- **Note**: Student-created notes for questions
- **Favorite**: Questions marked as favorites
- **AnswerKey**: Admin-managed answer keys and explanations

## How the Gemini Integration Works

1. **Upload**: Admin uploads PDF or Word file
2. **Parse**: Gemini AI extracts questions and options
3. **Validate**: System validates question format
4. **Store**: Questions saved to MongoDB
5. **Edit**: Admin can review and edit questions
6. **Display**: Questions available to students

Supported Question Formats:
- Multiple choice with 4-5 options (A-D or A-E)
- Questions with clear numbering
- Any PDF or Word document format

## API Endpoints Summary

### Authentication
- `POST /api/auth/register` - Register new account
- `POST /api/auth/login` - Login and get JWT
- `POST /api/auth/logout` - Logout and clear session

### Student Features
- `GET /api/exams/list` - List available exams
- `GET /api/exams/available-years` - Get years for exam type
- `GET /api/exams/random` - Get random exam
- `GET /api/exams/[id]/questions` - Get exam questions
- `POST /api/exams/[id]/submit` - Submit exam answers
- `GET /api/student/stats` - Get student statistics

### Admin Features
- `POST /api/admin/upload` - Upload exam paper (Gemini parsing)
- `GET /api/admin/exams` - List all exams
- `GET /api/admin/exams/[id]/questions` - Get editable questions
- `PATCH /api/admin/exams/[id]/questions` - Update question
- `GET /api/admin/analytics` - Get platform analytics

### User Features
- `POST /api/favorites/toggle` - Add/remove favorite
- `GET /api/favorites/list` - Get favorite questions
- `POST /api/notes/create` - Create note
- `GET /api/notes/list` - Get notes

## Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Go to [Vercel Dashboard](https://vercel.com/dashboard)
3. Click "Add New..." → "Project"
4. Import your GitHub repository
5. In Settings → Environment Variables, add:
   - `MONGODB_URI` (production MongoDB connection)
   - `JWT_SECRET` (strong secret)
   - `GEMINI_API_KEY` (your API key)
   - `NEXT_PUBLIC_APP_URL` (your Vercel domain)
6. Click Deploy

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED
```
- Verify MongoDB is running (if local)
- Check connection string in `.env.local`
- For Atlas: Verify IP whitelist includes your machine
- Test locally first before deploying

### Gemini API Error
```
Error: GEMINI_API_KEY is not defined
```
- Go to [Google AI Studio](https://aistudio.google.com/app/apikeys)
- Create API key if not done
- Add to `.env.local`
- Restart development server

### Login Issues
```
Invalid credentials error
```
- Ensure you've registered an account first
- Check email and password are correct
- Clear browser cookies if needed
- Try incognito window

### File Upload Fails
- Ensure file is PDF or Word format
- File should contain properly formatted questions
- Maximum file size: 50MB
- Check browser console for error details

### Questions Not Parsing
- Ensure questions have clear numbering (1, 2, 3...)
- Options should be labeled A, B, C, D (or A-E)
- One correct answer should be specified
- Try with simpler PDF first to test

## Performance Tips

1. **Database Optimization**
   - Create indexes on frequently queried fields
   - Use MongoDB connection pooling

2. **API Performance**
   - Cache exam lists on client
   - Implement pagination for large result sets
   - Use CDN for static files (automatic with Vercel)

3. **Frontend**
   - Enable image optimization
   - Use lazy loading for components
   - Minimize bundle size

## Security Considerations

- Always use HTTPS in production
- Set strong `JWT_SECRET` (minimum 32 characters)
- Enable MongoDB IP whitelist
- Use environment variables for sensitive data
- Implement rate limiting for file uploads
- Validate all file uploads
- Regular security updates

## Support & Help

1. Check this SETUP_GUIDE.md for common issues
2. Review DEPLOYMENT.md for deployment questions
3. Check console logs for error details
4. Test locally before deploying

## License

MIT License - Feel free to use for personal and commercial projects.
