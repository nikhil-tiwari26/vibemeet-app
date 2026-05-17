# VibeMeet - Video Conferencing Application

A modern, real-time video conferencing application built with React and Express.js. Connect with anyone, anywhere, anytime with crystal-clear video and audio communication.

## 🎥 Features

- **Real-time Video Conferencing** - High-quality peer-to-peer video communication
- **Audio Communication** - Clear audio with automatic noise management
- **User Authentication** - Secure signup/login with bcrypt encryption
- **Meeting Rooms** - Create and join meeting rooms instantly
- **Real-time Socket Communication** - Powered by Socket.io for instant connectivity
- **User Management** - User profiles and session management
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Meeting History** - Keep track of your past meetings
- **Landing Page** - Beautiful landing page with feature showcase

## 🛠 Tech Stack

### Backend
- **Framework**: Express.js 5.x (Node.js)
- **Database**: MongoDB with Mongoose ODM
- **Real-time Communication**: Socket.io 4.x
- **Authentication**: Bcrypt password hashing
- **Server**: Nodemon for development
- **API Status**: HTTP Status package

**Key Dependencies**:
- express (5.2.1)
- socket.io (4.8.3)
- mongoose (9.3.2)
- bcrypt (6.0.0)
- cors (2.8.6)
- nodemon (3.1.14)
- http-status (2.1.0)

### Frontend
- **Framework**: React 19.x
- **UI Library**: Material-UI (MUI) 5.x
- **Real-time Client**: Socket.io-client 4.x
- **HTTP Client**: Axios
- **Routing**: React Router DOM 7.x
- **Styling**: Emotion (CSS-in-JS)
- **Build Tool**: React Scripts 5.x

**Key Dependencies**:
- react (19.2.4)
- react-dom (19.2.4)
- @mui/material (5.18.0)
- @mui/icons-material (5.18.0)
- socket.io-client (4.8.3)
- axios (1.14.0)
- react-router-dom (7.13.2)
- @emotion/react & @emotion/styled (11.14.0 & 11.14.1)

## 📁 Project Structure

```
VibeMeet/
├── backend/
│   ├── src/
│   │   ├── app.js                    # Express app configuration
│   │   ├── controllers/
│   │   │   ├── socketManager.js      # WebRTC & Socket management
│   │   │   └── user.controllers.js   # User logic
│   │   ├── models/
│   │   │   ├── user.models.js        # User schema
│   │   │   └── meeting.models.js     # Meeting schema
│   │   └── routes/
│   │       └── user.routes.js        # User API routes
│   ├── package.json
│   └── node_modules/
│
└── frontend/
    ├── public/
    │   ├── index.html
    │   ├── favicon.ico
    │   ├── manifest.json             # PWA manifest
    │   ├── background.png
    │   ├── logo.png
    │   ├── meet.jpg
    │   ├── mobile.png
    │   ├── unsplash.jpg
    │   └── robots.txt
    ├── src/
    │   ├── App.js                    # Main app component
    │   ├── App.css                   # Global styles
    │   ├── index.js                  # React entry point
    │   ├── index.css                 # Global CSS
    │   ├── environment.js            # Environment config
    │   ├── pages/
    │   │   ├── landing.jsx           # Landing page
    │   │   ├── home.jsx              # Home/dashboard
    │   │   ├── authentication.jsx    # Login/signup
    │   │   ├── VideoMeet.jsx         # Video conferencing room
    │   │   └── history.jsx           # Meeting history
    │   ├── contexts/
    │   │   └── AuthContexts.js       # Auth context provider
    │   ├── styles/
    │   │   └── videoComponent.module.css
    │   ├── utils/
    │   │   └── withAuth.jsx          # Auth HOC
    │   ├── assets/
    │   └── App.test.js
    ├── package.json
    └── node_modules/
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas cloud)
- npm or yarn
- Modern web browser with WebRTC support

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/vibemeet
# or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/vibemeet

NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_here
```

4. Start the development server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory:
```env
REACT_APP_BACKEND_URL=http://localhost:5000
```

4. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 📝 Available Scripts

### Backend Scripts
- `npm run dev` - Start development server with Nodemon
- `npm start` - Start with Nodemon
- `npm run prod` - Start production server with PM2

### Frontend Scripts
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from react-scripts (irreversible)

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/verify` - Verify JWT token

### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile
- `GET /api/users` - Get all users

### Meetings
- `POST /api/meetings/create` - Create meeting
- `GET /api/meetings/:id` - Get meeting details
- `GET /api/meetings/user/:userId` - Get user's meetings
- `PUT /api/meetings/:id/end` - End meeting

## 🔌 Socket.io Events

### Connection Events
- `connect` - User connects to server
- `disconnect` - User disconnects
- `user-online` - Broadcast when user comes online

### Meeting Events
- `join-room` - User joins meeting room
- `leave-room` - User leaves meeting room
- `offer` - WebRTC offer signal
- `answer` - WebRTC answer signal
- `ice-candidate` - ICE candidate for connection
- `user-joined` - Notify other users of new participant
- `user-left` - Notify when participant leaves

### Chat Events
- `send-message` - Send chat message
- `receive-message` - Receive chat message

## 🗄️ Database Models

### User Model
```javascript
{
  _id: ObjectId,
  email: String (unique),
  password: String (hashed),
  firstName: String,
  lastName: String,
  profilePicture: String,
  bio: String,
  status: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Meeting Model
```javascript
{
  _id: ObjectId,
  roomId: String (unique),
  createdBy: ObjectId (User ref),
  title: String,
  participants: [ObjectId], // User references
  startTime: Date,
  endTime: Date,
  duration: Number,
  recordingUrl: String,
  status: String (active/ended),
  createdAt: Date,
  updatedAt: Date
}
```

## 🔐 Security Features

- **Password Security**: Bcrypt hashing with salt rounds
- **JWT Authentication**: Secure token-based auth
- **CORS Protection**: Configured CORS for safe cross-origin requests
- **Environment Variables**: Sensitive data protected
- **Input Validation**: API request validation
- **WebRTC Security**: Secure peer connections

## 🌐 How It Works

1. **User Authentication**: Users sign up/login with secure credentials
2. **Room Creation**: Users create or join meeting rooms
3. **Peer Connection**: WebRTC P2P connection established via Socket.io signaling
4. **Real-time Communication**: Video/audio streams transmitted peer-to-peer
5. **Server Signaling**: Server coordinates connection setup only
6. **Meeting History**: Meetings recorded for future reference

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers with WebRTC support

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB instance (MongoDB Atlas recommended)
2. Configure environment variables
3. Use PM2 for process management:
   ```bash
   pm2 start src/app.js --name "vibemeet-backend"
   ```
4. Deploy to Heroku, AWS, DigitalOcean, or similar

### Frontend Deployment
1. Build production bundle:
   ```bash
   npm run build
   ```
2. Deploy `build` folder to Vercel, Netlify, or similar hosting
3. Update `REACT_APP_BACKEND_URL` in environment

## 🐛 Troubleshooting

### Connection Issues
- Ensure backend is running on correct port
- Check MongoDB connection string
- Verify firewall/port settings
- Check browser console for errors

### WebRTC Issues
- Ensure browser has camera/microphone permissions
- Check browser WebRTC support
- Verify STUN/TURN server configuration (if needed)

### Socket.io Issues
- Clear browser cache
- Check CORS configuration
- Verify Socket.io version compatibility

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

## 📄 License

ISC License - See LICENSE file for details

## 👨‍💻 Author

**Nikhil Tiwari**
- GitHub: [@nikhil-tiwari26](https://github.com/nikhil-tiwari26)
- Email: nikhiltiwari@example.com

## 🆘 Support & Feedback

- 📧 Email: support@vibemeet.com
- 💬 GitHub Issues: [Report a bug](https://github.com/nikhil-tiwari26/vibemeet-app/issues)
- 📱 Twitter: [@VibeMeet](https://twitter.com/vibemeet)

## 🎉 Acknowledgments

- React community for the amazing framework
- Material-UI for beautiful components
- Socket.io for real-time capabilities
- WebRTC for peer-to-peer technology

---

**Ready to connect? [Start a meeting now!](http://localhost:3000)** 🎥✨
