# CreatorPulse Frontend

A modern, minimalist frontend for CreatorPulse - a daily newsletter draft automation tool for independent content creators.

## 🚀 Features

- **Modern Design**: Clean, minimalist interface built with Tailwind CSS
- **Responsive Layout**: Optimized for desktop and mobile devices
- **Authentication**: Secure login/signup with email verification
- **Onboarding Flow**: Step-by-step setup for sources and voice training
- **Dashboard**: Comprehensive overview with analytics and quick actions
- **Source Management**: Add and manage Twitter handles and RSS feeds
- **Draft Management**: Review, edit, and provide feedback on newsletter drafts
- **Voice Training**: Upload past newsletters to train AI on writing style
- **Settings**: Configure delivery preferences and user preferences

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Custom component library with Radix UI primitives
- **Icons**: Lucide React
- **Forms**: React Hook Form with Zod validation
- **Animations**: Framer Motion

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd creatorpulse-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Design System

### Colors
- **Primary**: Blue gradient (#0ea5e9 to #0284c7)
- **Success**: Green (#22c55e)
- **Warning**: Amber (#f59e0b)
- **Error**: Red (#ef4444)
- **Gray**: Neutral grays for text and backgrounds

### Typography
- **Font**: Inter (Google Fonts)
- **Headings**: Bold, clear hierarchy
- **Body**: Clean, readable text

### Components
- **Buttons**: Primary, secondary, outline, and ghost variants
- **Cards**: Consistent spacing and shadows
- **Forms**: Clean inputs with validation states
- **Badges**: Status indicators and labels

## 📱 Pages & Features

### Landing Page (`/`)
- Hero section with value proposition
- Feature highlights
- How it works section
- Call-to-action

### Authentication (`/auth`)
- **Login** (`/auth/login`): Email/password with Google OAuth
- **Signup** (`/auth/signup`): Account creation with validation
- **Forgot Password** (`/auth/forgot-password`): Password reset flow

### Onboarding (`/onboarding`)
- **Step 1**: Connect Twitter handles and RSS feeds
- **Step 2**: Upload voice training samples
- **Step 3**: Configure delivery preferences

### Dashboard (`/dashboard`)
- **Overview** (`/dashboard`): Stats, recent drafts, trending topics
- **Sources** (`/dashboard/sources`): Manage Twitter/RSS sources
- **Voice Training** (`/dashboard/voice`): Upload newsletter samples
- **Drafts** (`/dashboard/drafts`): Review and edit drafts
- **Analytics** (`/dashboard/analytics`): Performance metrics
- **Settings** (`/dashboard/settings`): User preferences

## 🔧 Development

### Project Structure
```
├── app/                    # Next.js App Router pages
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Dashboard pages
│   ├── onboarding/        # Onboarding flow
│   └── layout.tsx         # Root layout
├── components/            # Reusable components
│   ├── ui/               # Base UI components
│   └── layout/           # Layout components
├── lib/                  # Utilities and helpers
├── types/                # TypeScript type definitions
├── styles/               # Global styles
└── public/               # Static assets
```

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler

### Code Style
- **ESLint**: Configured with Next.js recommended rules
- **Prettier**: Code formatting (recommended)
- **TypeScript**: Strict mode enabled
- **Import Sorting**: Organized imports

## 🎯 Key Features Implementation

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Flexible grid layouts
- Touch-friendly interactions

### Accessibility
- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Focus management
- Color contrast compliance

### Performance
- Next.js optimization
- Image optimization
- Code splitting
- Lazy loading
- Efficient re-renders

### State Management
- React hooks for local state
- Form state with React Hook Form
- URL state for navigation
- Context for global state (if needed)

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Configure environment variables
3. Deploy automatically on push

### Other Platforms
- **Netlify**: Build command: `npm run build`, Publish directory: `out`
- **AWS Amplify**: Configure build settings
- **Railway**: Deploy directly from GitHub

## 🔐 Environment Variables

Create a `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 📝 API Integration

The frontend is designed to work with a REST API. Key endpoints:

- `POST /api/auth/login` - User authentication
- `POST /api/auth/signup` - User registration
- `GET /api/sources` - Fetch user sources
- `POST /api/sources` - Add new source
- `GET /api/drafts` - Fetch user drafts
- `POST /api/drafts/{id}/feedback` - Submit feedback

## 🎨 Customization

### Branding
- Update colors in `tailwind.config.js`
- Replace logo in header components
- Modify typography in `styles/globals.css`

### Features
- Add new pages in `app/` directory
- Create components in `components/` directory
- Extend types in `types/index.ts`

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For questions or support, please contact the development team or create an issue in the repository.
