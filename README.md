# Community AI Forum 🤖💬

A modern community forum with AI-powered features built for the WMA Hackathon.

## 🚀 Features

### Core Features
- **Authentication**: Secure JWT-based login/register system
- **Posts & Comments**: Create, edit, delete posts with tagging system
- **Voting System**: Upvote/downvote posts and comments
- **User Profiles**: Bio, avatar, posts, comments, and reputation tracking
- **Leaderboard**: Community ranking by reputation score
- **Gamification**: Point-based reputation system

### AI Features (Optional)
- **Discussion Summarizer**: AI-powered key takeaways from post threads
- **Draft Generator**: Generate post drafts from short prompts

## 🛠️ Tech Stack

- **Backend**: Node.js + Express + MongoDB (Mongoose)
- **Frontend**: React.js / Next.js
- **Authentication**: JWT + bcrypt
- **AI Integration**: OpenAI API (optional)

## 📊 Gamification System

- **+10 points** → Post receives upvote
- **+5 points** → Comment receives upvote  
- **+2 points** → User gives upvote (encourages engagement)
- **-2 points** → Post/comment receives downvote

## 🏗️ Project Structure

```
community-ai-forum/
├── backend/                 # Node.js + Express API
│   ├── config/             # Database & environment config
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Auth & validation middleware
│   ├── models/            # MongoDB/Mongoose models
│   ├── routes/            # API routes
│   ├── services/          # Business logic & AI services
│   └── utils/             # Helper functions
├── frontend/              # React/Next.js application
│   ├── components/        # Reusable UI components
│   ├── contexts/          # React contexts (Auth, etc.)
│   ├── hooks/             # Custom React hooks
│   ├── pages/             # Next.js pages
│   ├── styles/            # CSS/styling files
│   └── utils/             # Frontend utilities
└── shared/                # Shared types & utilities
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd community-ai-forum
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Environment Setup**
   ```bash
   # Backend environment
   cd ../backend
   cp .env.example .env
   # Edit .env with your MongoDB URI and JWT secret
   ```

5. **Start Development Servers**
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm run dev

   # Terminal 2 - Frontend  
   cd frontend
   npm run dev
   ```

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (protected)

### Posts Endpoints
- `GET /api/posts` - Get all posts (with pagination)
- `POST /api/posts` - Create new post (protected)
- `GET /api/posts/:id` - Get single post
- `PUT /api/posts/:id` - Update post (protected)
- `DELETE /api/posts/:id` - Delete post (protected)

### Comments Endpoints
- `GET /api/posts/:id/comments` - Get post comments
- `POST /api/posts/:id/comments` - Add comment (protected)
- `PUT /api/comments/:id` - Update comment (protected)
- `DELETE /api/comments/:id` - Delete comment (protected)

### Voting Endpoints
- `POST /api/posts/:id/vote` - Vote on post (protected)
- `POST /api/comments/:id/vote` - Vote on comment (protected)

### User & Leaderboard
- `GET /api/users/:username` - Get user profile
- `PUT /api/users/profile` - Update profile (protected)
- `GET /api/leaderboard` - Get top users by reputation

## 🤖 AI Features

### Post Summarization
```javascript
POST /api/ai/summarize
{
  "postId": "post_id_here"
}
```

### Draft Generation
```javascript
POST /api/ai/generate-draft
{
  "prompt": "Short topic description"
}
```

## 🎯 Development Roadmap

- [x] Project setup and structure
- [ ] Backend API development
- [ ] Database models and relationships
- [ ] Authentication system
- [ ] Frontend React application
- [ ] UI components and pages
- [ ] Integration and testing
- [ ] AI features (optional)
- [ ] Deployment preparation

## 🤝 Contributing

This is a hackathon project! Feel free to contribute by:
1. Forking the repository
2. Creating a feature branch
3. Making your changes
4. Submitting a pull request

## 📄 License

MIT License - feel free to use this project for learning and development!

---

**Built with ❤️ for the WMA Hackathon**
