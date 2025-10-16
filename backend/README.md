# CreatorPulse Backend

A robust Node.js/Express backend API for CreatorPulse - an AI-powered newsletter automation platform for content creators.

## 🚀 Features

- **Authentication & Authorization**: JWT-based auth with refresh tokens
- **Source Management**: Twitter handles and RSS feed management
- **Content Crawling**: Automated content aggregation from sources
- **AI Newsletter Generation**: AI-powered draft generation with voice matching
- **Trend Detection**: Real-time trend analysis and topic extraction
- **Email Delivery**: Automated newsletter delivery with inline editing
- **Analytics & Reporting**: Comprehensive performance metrics
- **File Upload**: Newsletter sample uploads for voice training

## 🛠️ Tech Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: PostgreSQL with Prisma ORM
- **Cache**: Redis (optional)
- **Authentication**: JWT with bcrypt
- **File Upload**: Multer
- **Content Parsing**: Cheerio, RSS Parser
- **AI Integration**: OpenAI API (planned)
- **Email**: Nodemailer
- **Monitoring**: Winston logging

## 📦 Installation

1. **Clone and navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   # Edit .env with your configuration
   ```

4. **Set up database**
   ```bash
   # Install PostgreSQL and create database
   createdb creatorpulse
   
   # Run Prisma migrations
   npm run db:migrate
   ```

5. **Generate Prisma client**
   ```bash
   npm run db:generate
   ```

6. **Start development server**
   ```bash
   npm run dev
   ```

## 🔧 Configuration

### Environment Variables

Create a `.env` file with the following variables:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/creatorpulse"

# JWT
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRES_IN="7d"

# Server
PORT=8000
NODE_ENV="development"
FRONTEND_URL="http://localhost:3000"

# Email (Optional)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"

# Redis (Optional)
REDIS_URL="redis://localhost:6379"

# AI Services (Optional)
OPENAI_API_KEY="your-openai-api-key"

# File Upload
MAX_FILE_SIZE=10485760
UPLOAD_DIR="./uploads"
```

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/          # Database and Redis configuration
│   ├── controllers/     # Route handlers
│   ├── middleware/      # Custom middleware
│   ├── routes/          # API routes
│   ├── services/        # Business logic services
│   ├── types/           # TypeScript type definitions
│   ├── utils/           # Utility functions
│   └── server.ts        # Main server file
├── prisma/
│   ├── schema.prisma    # Database schema
│   └── seed.ts          # Database seeding
├── logs/                # Application logs
├── uploads/             # File uploads
└── package.json
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh JWT token
- `POST /api/auth/logout` - User logout
- `POST /api/auth/forgot-password` - Password reset request
- `POST /api/auth/reset-password` - Password reset
- `GET /api/auth/profile` - Get user profile

### Sources
- `GET /api/sources` - Get user sources
- `POST /api/sources` - Create new source
- `PUT /api/sources/:id` - Update source
- `DELETE /api/sources/:id` - Delete source
- `POST /api/sources/:id/refresh` - Refresh source
- `GET /api/sources/stats` - Get source statistics

### Newsletters
- `GET /api/newsletters` - Get user newsletters
- `POST /api/newsletters/upload` - Upload newsletter samples
- `DELETE /api/newsletters/:id` - Delete newsletter
- `GET /api/newsletters/stats` - Get newsletter statistics

### Drafts
- `GET /api/drafts` - Get user drafts
- `GET /api/drafts/:id` - Get specific draft
- `PUT /api/drafts/:id` - Update draft
- `POST /api/drafts/:id/feedback` - Submit feedback
- `GET /api/drafts/stats/overview` - Get draft statistics

### Analytics
- `GET /api/analytics/overview` - Analytics overview
- `GET /api/analytics/performance` - Performance metrics
- `GET /api/analytics/trends` - Trend analysis
- `GET /api/analytics/sources` - Source performance
- `GET /api/analytics/engagement` - Engagement metrics
- `GET /api/analytics/export` - Export user data

### Webhooks
- `POST /api/webhooks/email/delivery` - Email delivery status
- `POST /api/webhooks/email/opens` - Email open tracking
- `POST /api/webhooks/email/clicks` - Email click tracking

## 🔄 Background Jobs

The backend includes several background services:

- **Content Crawling**: Scheduled crawling of RSS feeds and Twitter accounts
- **Newsletter Generation**: Daily/weekly newsletter draft generation
- **Trend Detection**: Real-time trend analysis
- **Email Delivery**: Scheduled email sending
- **Data Cleanup**: Automatic cleanup of old content

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

## 📊 Database

### Key Models

- **User**: User accounts and preferences
- **Source**: Twitter handles and RSS feeds
- **Newsletter**: User's past newsletters for voice training
- **Draft**: Generated newsletter drafts
- **Trend**: Detected trending topics
- **Content**: Crawled content from sources
- **Feedback**: User feedback on drafts
- **UsageStats**: User performance metrics

### Migrations

```bash
# Create new migration
npm run db:migrate

# Reset database
npm run db:reset

# View database in Prisma Studio
npm run db:studio
```

## 🚀 Deployment

### Docker (Recommended)

```bash
# Build image
docker build -t creatorpulse-backend .

# Run container
docker run -p 8000:8000 --env-file .env creatorpulse-backend
```

### Manual Deployment

```bash
# Build for production
npm run build

# Start production server
npm start
```

### Environment Setup

For production deployment:

1. Set `NODE_ENV=production`
2. Use a production PostgreSQL database
3. Set up Redis for caching
4. Configure SMTP for email delivery
5. Set up proper logging and monitoring

## 📈 Monitoring

The backend includes comprehensive logging and monitoring:

- **Winston Logging**: Structured logging with different levels
- **Error Tracking**: Centralized error handling and reporting
- **Performance Metrics**: Request timing and database query monitoring
- **Health Checks**: Built-in health check endpoints

## 🔐 Security

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt with salt rounds
- **Rate Limiting**: Request rate limiting per IP
- **Input Validation**: Comprehensive input validation and sanitization
- **CORS Configuration**: Proper CORS setup
- **Helmet Security**: Security headers and protection

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.
