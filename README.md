# CodeProfile 🚀

A comprehensive coding profile tracker that consolidates your competitive programming achievements across multiple platforms including LeetCode, Codeforces, and CodeChef.

## ✨ Features

- **Multi-Platform Integration**: Track your progress across LeetCode, Codeforces, and CodeChef
- **Unified Dashboard**: View all your coding statistics in one place
- **Activity Heatmap**: Visualize your coding activity over time with beautiful heatmaps
- **Real-time Data**: Fetch live data from competitive programming platforms
- **User Authentication**: Secure user accounts with Supabase authentication
- **Responsive Design**: Modern, mobile-friendly interface built with React and Tailwind CSS

## 🛠️ Tech Stack

### Frontend
- **React 18** with Vite
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Router** for navigation
- **Supabase Client** for authentication

### Backend
- **Node.js** with Express
- **Supabase** for database and authentication
- **Axios** for API requests
- **Cheerio** for web scraping
- **JWT** for secure authentication

### Database
- **Supabase PostgreSQL** for data storage
- **Row Level Security (RLS)** for data protection

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Yash1889/CodeProfile.git
   cd CodeProfile
   ```

2. **Install dependencies**
   ```bash
   # Install backend dependencies
   cd cp-tracker/backend
   npm install
   
   # Install frontend dependencies
   cd ../frontend
   npm install
   ```

3. **Environment Setup**

   **Backend (.env)**
   ```bash
   PORT=3000
   NODE_ENV=development
   FRONTEND_PROD_URL=http://localhost:5173
   SUPABASE_URL=your_supabase_url
   SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   ```

   **Frontend (.env)**
   ```bash
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_KEY=your_supabase_anon_key
   VITE_REDIRECT_URL=http://localhost:5173
   VITE_BACKEND_URL=http://localhost:3000
   ```

4. **Database Setup**
   
   Run the SQL script in your Supabase SQL Editor:
   ```sql
   -- Create total_questions table
   CREATE TABLE IF NOT EXISTS total_questions (
     id UUID REFERENCES auth.users(id) PRIMARY KEY,
     leetcode_total INTEGER DEFAULT 0,
     leetcode_easy INTEGER DEFAULT 0,
     leetcode_medium INTEGER DEFAULT 0,
     leetcode_hard INTEGER DEFAULT 0,
     codechef_total INTEGER DEFAULT 0,
     codeforces_total INTEGER DEFAULT 0,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Create contest_ranking_info table
   CREATE TABLE IF NOT EXISTS contest_ranking_info (
     id UUID REFERENCES auth.users(id) PRIMARY KEY,
     leetcode_recent_contest_rating INTEGER,
     leetcode_max_contest_rating INTEGER,
     codechef_stars INTEGER,
     codechef_recent_contest_rating INTEGER,
     codechef_max_contest_rating INTEGER,
     codeforces_recent_contest_rating INTEGER,
     codeforces_max_contest_rating INTEGER,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );
   ```

5. **Start the application**
   ```bash
   # Start backend (in backend directory)
   npm start
   
   # Start frontend (in frontend directory)
   npm run dev
   ```

6. **Open your browser**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000

## 📱 Usage

1. **Sign Up/Login**: Create an account or sign in with your existing credentials
2. **Complete Profile**: Add your usernames for LeetCode, Codeforces, and CodeChef
3. **View Dashboard**: See your consolidated coding statistics
4. **Track Progress**: Monitor your problem-solving activity with interactive heatmaps
5. **Update Profile**: Keep your information current as you progress

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### User Profile
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile

### Dashboard
- `GET /api/dashboard/:id` - Get user dashboard data
- `GET /api/heatmap` - Get combined activity heatmap

### Platform Data
- `GET /api/leetcode/:username` - LeetCode user data
- `GET /api/codechef/:username` - CodeChef user data
- `GET /api/codeforces/:username` - Codeforces user data

## 🎯 Features in Detail

### Activity Heatmap
- **Multi-platform aggregation**: Combines data from all platforms
- **Interactive visualization**: Hover to see submission details
- **Streak tracking**: Monitor your daily coding consistency
- **Yearly overview**: Track your progress over time

### Problem Statistics
- **Total problems solved**: Across all platforms
- **Difficulty breakdown**: Easy, Medium, Hard problems
- **Platform-specific stats**: Individual platform achievements
- **Real-time updates**: Live data from competitive platforms

### User Experience
- **Responsive design**: Works on all devices
- **Dark/Light mode**: Customizable interface
- **Smooth animations**: Enhanced user experience
- **Intuitive navigation**: Easy to use interface

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **LeetCode API** for problem-solving data
- **Codeforces API** for contest and submission data
- **CodeChef** for competitive programming statistics
- **Supabase** for backend infrastructure
- **React Community** for amazing tools and libraries

## 📞 Support

If you have any questions or need help:
- Create an issue on GitHub
- Contact: [yashrajgupta188@gmail.com]

---

**Happy Coding! 🎉**

*Built with ❤️ by [Yash Raj Gupta](https://github.com/Yash1889)*
