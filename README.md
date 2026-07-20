# CareerVault - Full Stack Application

A production-grade full-stack web application for managing career resources and tracking job applications with an elegant glassmorphism UI.

## Features Implemented

### ✅ Authentication
- **Email + 4-Digit PIN** authentication (no Google OAuth, no email OTP)
- JWT-based session management
- Auto-login on page refresh
- Persistent login state
- PIN change functionality
- Account deletion

### ✅ Dashboard
- **Application Statistics**: Total, Offers, Interviews, Pending
- **Quick Actions**: Add Application, Add Toolkit Item, Manage Toolkit, View All
- **Recent Applications**: Quick view of latest applications
- **Responsive Grid Layout**

### ✅ Applications Module
- **Full CRUD Operations**: Create, Read, Update, Delete
- **Status Tracking**: Saved, Applied, Referral Requested, Referral Received, Assessment, Interview, Offer, Rejected, Withdrawn
- **Fields Tracked**:
  - Company Name, Role, Status
  - Job Source & Link
  - Applied Date & Deadline
  - Notes & Attachments
  - Timeline Events
- **Actions**: Edit, Delete, View Status
- **Card Layout** with visual status indicators

### ✅ Toolkit Module
- **Category Management**: Create, Edit, Delete categories
- **Item Types**: Text, Link, File, Note, Template
- **Full CRUD Operations** for toolkit items
- **Favorite Toggle** for important items
- **Item Fields**:
  - Title, Description, Category
  - Type-specific content (text/url)
  - Timestamps
- **Card-based display** with category labels

### ✅ Settings Page
- Change PIN
- View current email
- Logout
- Account management

### ✅ User Interface
- **Dark Mode Glassmorphism Design**
- **Responsive**: Desktop, Tablet, Mobile
- **Sidebar Navigation** with active state
- **Top Navigation Bar**
- **Modal Forms** for all CRUD operations
- **Modal Dialogs** for confirmations
- **Empty States** with helpful messages
- **Loading States**
- **Form Validation**
- **Error Handling**

## Tech Stack

### Frontend
- React 19
- React Router DOM 6
- Vite (dev server)
- Axios (API client)
- Tailwind CSS + Custom CSS
- Context API (state management)

### Backend
- Node.js
- Express.js
- MongoDB (with in-memory fallback for development)
- Mongoose (ODM)
- JWT (authentication)
- bcryptjs (password hashing)
- Multer (file uploads)
- Cloudinary (file storage)

## Project Structure

```
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AppShell.jsx          # Main layout wrapper
│   │   │   ├── ProtectedRoute.jsx    # Auth guard
│   │   │   ├── Modal.jsx             # Reusable modal
│   │   │   ├── ApplicationForm.jsx   # App form (create/edit)
│   │   │   ├── ToolkitForm.jsx       # Toolkit form (create/edit)
│   │   │   └── CategoryForm.jsx      # Category form (create/edit)
│   │   ├── pages/
│   │   │   ├── Login.jsx             # Auth page
│   │   │   ├── Dashboard.jsx         # Main dashboard
│   │   │   ├── Applications.jsx      # Applications list
│   │   │   ├── Toolkit.jsx           # Toolkit items
│   │   │   └── Settings.jsx          # User settings
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx       # Auth state
│   │   ├── services/
│   │   │   ├── api.js                # Axios instance with interceptors
│   │   │   └── auth.service.js       # Auth API calls
│   │   ├── utils/
│   │   │   └── hooks.js              # useModal, useForm hooks
│   │   ├── App.jsx                   # Router setup
│   │   ├── App.css                   # Global styles
│   │   └── main.jsx                  # Entry point
│   └── package.json
│
└── backend/
    ├── server.js                     # Express app entry
    ├── config/
    │   └── db.js                     # MongoDB connection
    ├── models/
    │   ├── User.js
    │   ├── Application.js
    │   ├── ToolkitCategory.js
    │   └── ToolkitItem.js
    ├── controllers/
    │   ├── auth.controller.js
    │   ├── applications.controller.js
    │   ├── toolkit.controller.js
    │   ├── categories.controller.js
    │   ├── profile.controller.js
    │   ├── search.controller.js
    │   └── uploads.controller.js
    ├── routes/
    │   ├── auth.routes.js
    │   ├── applications.routes.js
    │   ├── toolkit.routes.js
    │   ├── categories.routes.js
    │   ├── profile.routes.js
    │   ├── search.routes.js
    │   └── uploads.routes.js
    ├── middleware/
    │   └── auth.middleware.js
    ├── services/
    │   └── cloudinary.service.js
    ├── .env.example
    └── package.json
```

## Setup Instructions

### Prerequisites
- Node.js v18+ and npm
- MongoDB (optional - app uses in-memory fallback for dev)

### Backend Setup

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Create `.env` file from example:**
```bash
cp .env.example .env
```

3. **Configure environment variables in `.env`:**
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/careervault
JWT_SECRET=your_secret_key_here
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

4. **Install dependencies:**
```bash
npm install
```

5. **Start development server:**
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Create `.env` file (optional):**
```bash
cp .env.example .env
```

3. **Configure API URL in `.env`:**
```
VITE_API_URL=http://localhost:5000
```

4. **Install dependencies:**
```bash
npm install
```

5. **Start development server:**
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout
- `GET /auth/me` - Get current user
- `POST /auth/change-pin` - Change PIN

### Applications
- `GET /applications` - List all applications
- `GET /applications/stats` - Get statistics
- `GET /applications/:id` - Get single application
- `POST /applications` - Create application
- `PUT /applications/:id` - Update application
- `DELETE /applications/:id` - Delete application

### Toolkit
- `GET /toolkit` - List all toolkit items
- `GET /toolkit/:id` - Get single item
- `POST /toolkit` - Create item
- `PUT /toolkit/:id` - Update item
- `DELETE /toolkit/:id` - Delete item
- `PATCH /toolkit/:id/favorite` - Toggle favorite

### Categories
- `GET /categories` - List all categories
- `POST /categories` - Create category
- `PUT /categories/:id` - Update category
- `DELETE /categories/:id` - Delete category

### Other
- `GET /profile` - Get profile
- `PUT /profile` - Update profile
- `DELETE /profile` - Delete account
- `GET /search?q=query` - Global search
- `POST /uploads/resume` - Upload resume

## Usage Examples

### Register & Login

1. Visit `http://localhost:5173`
2. Click "Create new account"
3. Enter email and 4-digit PIN
4. Auto-login and redirect to dashboard

### Add Application

1. Click "Add Application" button on Dashboard or Applications page
2. Fill in company name, role, status
3. (Optional) Add job link, source, dates, notes
4. Click "Create"

### Manage Toolkit

1. Go to Toolkit page
2. Click "+ Category" to create a new category
3. Click "+ Item" to add toolkit item
4. Select category and type (text, link, note, template)
5. Edit/Delete/Favorite items from the list

### Dashboard Quick Actions

1. **View Stats**: See total apps, offers, interviews, pending
2. **Recent Apps**: Click recent applications to open Details
3. **Quick Actions**: Add app, add toolkit, manage toolkit, view all

## Database Models

### User
- email (unique)
- pinHash (bcrypt hashed)
- name
- theme (light/dark)
- favorites (array)
- timestamps

### Application
- user (reference)
- companyName, role, status
- jobSource, jobLink
- appliedDate, deadline
- referral tracking fields
- communication flags (mailSent, linkedinSent, whatsappSent)
- response, notes, attachments
- nextFollowup, timeline
- favorite flag
- timestamps

### ToolkitCategory
- user (reference)
- title, description
- timestamps

### ToolkitItem
- user (reference)
- category (reference)
- title, description
- type (text, link, file, note, template)
- content/url
- favorite flag
- timestamps

## Development Notes

### Running Both Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Hot Reload
- Backend: Nodemon watches file changes
- Frontend: Vite provides instant HMR

### MongoDB Connection
- If local MongoDB unavailable, app uses in-memory fallback
- Data persists only during session with in-memory mode
- For production, configure proper MongoDB URI

### API Interceptors
- All requests include JWT token from localStorage
- Auto-logout on 401 Unauthorized
- Error messages displayed in forms

## Production Build

### Frontend
```bash
cd frontend
npm run build
npm run preview
```

### Backend
```bash
cd backend
npm start
```

## Future Enhancements

- Email notifications for application deadlines
- Resume preview & PDF generation
- Interview prep guides
- Salary negotiation templates
- Calendar integration
- Mobile app
- Team collaboration features
- Analytics & insights

## License

ISC

## Support

For issues or questions, check the GitHub repository.
