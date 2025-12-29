# ExamPro - CBT Mock Exam Platform Setup Guide

## Overview
ExamPro is a comprehensive Computer-Based Test (CBT) mock examination platform built with Next.js, MongoDB, and Korapay. This guide will help you set up and run the application.

## System Requirements
- Node.js 18.17 or later
- MongoDB database (local or MongoDB Atlas)
- Korapay account for payment processing

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
git clone <your-repo-url>
cd cbt-exam-app
npm install
# or
yarn install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory and add the following variables:

```env
# MongoDB Connection
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/cbt_exams

# JWT Secret (generate a secure random string)
JWT_SECRET=your-super-secret-jwt-key-min-32-characters

# Korapay Configuration
KORAPAY_SECRET_KEY=your_korapay_secret_key_from_dashboard
KORAPAY_PUBLIC_KEY=your_korapay_public_key_from_dashboard

# Application URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Set Up MongoDB

#### Option A: MongoDB Atlas (Cloud - Recommended)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new project and cluster
4. Get your connection string: `mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>`
5. Add your connection string to `.env.local`

#### Option B: Local MongoDB
1. Install MongoDB locally: [MongoDB Community Edition](https://docs.mongodb.com/manual/administration/install-community/)
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/cbt_exams`

### 4. Set Up Korapay

1. Go to [Korapay Dashboard](https://dashboard.korapay.com)
2. Create an account and verify your business
3. Get your API keys from the dashboard
4. Add keys to `.env.local`:
   - `KORAPAY_SECRET_KEY`
   - `KORAPAY_PUBLIC_KEY`

### 5. Run Development Server

```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:3000`

## Default Test Accounts

### Admin Account
- Email: `admin@exampro.com`
- Password: `AdminPassword123!`
- Role: Admin

### Student Account
- Email: `student@exampro.com`
- Password: `StudentPassword123!`
- Role: Student

## Key Features

### For Students
- **Browse Exams**: Filter by exam type (JAMB, WAEC, NECO), year, and subject
- **Take Exams**: Timed or practice mode with real-time timer
- **Track Progress**: View statistics and performance analytics
- **Favorites**: Save questions for later review
- **Notes**: Add personal notes to questions
- **Premium Features**: View correct answers and marking guides
- **Subscription**: Monthly or yearly premium plans via Korapay

### For Admins
- **Upload Papers**: Upload PDF/Word exam papers
- **Manage Content**: Organize exams by type, year, and subject
- **Quality Control**: Manage marking guides and explanations

## Project Structure

```
cbt-exam-app/
├── app/
│   ├── api/              # API routes
│   ├── admin/            # Admin pages
│   ├── student/          # Student pages
│   ├── exam/             # Exam interface
│   ├── pricing/          # Pricing page
│   └── layout.tsx        # Root layout
├── components/
│   ├── admin/            # Admin components
│   ├── student/          # Student components
│   ├── exam/             # Exam components
│   └── pricing/          # Pricing components
├── lib/
│   ├── models/           # MongoDB models
│   ├── auth.ts           # Authentication logic
│   └── db.ts             # Database connection
├── .env.example          # Environment variables template
└── package.json          # Dependencies
```

## Database Models

- **User**: Student and admin accounts with authentication
- **ExamType**: JAMB, WAEC, NECO, etc.
- **Subject**: Subjects for each exam type
- **ExamPaper**: Uploaded exam papers with metadata
- **Question**: Individual questions with options
- **ExamAttempt**: Records of exams taken by students
- **Note**: User-created notes for questions
- **Favorite**: Questions marked as favorites
- **Subscription**: Premium subscription records

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Exams
- `GET /api/exams/list` - List exam papers
- `GET /api/exams/[id]/questions` - Get questions for exam
- `POST /api/exams/submit` - Submit exam answers

### Favorites
- `POST /api/favorites/toggle` - Toggle favorite status
- `GET /api/favorites/list` - Get user's favorites

### Notes
- `POST /api/notes/create` - Create note
- `GET /api/notes/list` - Get user's notes

### Payments
- `POST /api/payments/initialize` - Initialize Korapay payment
- `POST /api/payments/webhook` - Korapay webhook handler

## Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Go to [Vercel Dashboard](https://vercel.com/dashboard)
3. Click "Add New..." → "Project"
4. Import your repository
5. Add environment variables in project settings
6. Deploy

### Deploy to Other Platforms

For Netlify, Railway, or other platforms:
1. Follow their deployment guides
2. Set up MongoDB Atlas connection
3. Configure environment variables
4. Deploy

## Troubleshooting

### MongoDB Connection Error
- Verify MongoDB URI is correct
- Check MongoDB Atlas IP whitelist
- Ensure database user has proper permissions

### Payment Integration Issues
- Verify Korapay API keys are correct
- Check webhook URL is accessible
- Test with Korapay test credentials first

### JWT Token Issues
- Ensure `JWT_SECRET` is set and secure
- Clear browser cookies and try logging in again

## Security Considerations

- Always use HTTPS in production
- Set strong `JWT_SECRET` (minimum 32 characters)
- Enable MongoDB IP whitelist
- Use environment variables for sensitive data
- Implement rate limiting for API routes
- Regular security audits of file uploads

## Support

For issues or questions:
1. Check GitHub issues
2. Review documentation
3. Contact support team

## License

MIT License - See LICENSE file for details
