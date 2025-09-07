# Switch from Firebase to Flask Backend

## Backend Setup
- [x] Create backend/ directory for Flask app
- [x] Set up Flask app with requirements.txt
- [x] Install Flask dependencies (Flask, Flask-SQLAlchemy, Flask-JWT-Extended, Flask-CORS, Werkzeug)
- [x] Create database models (User, Summary, Recording)
- [x] Set up SQLite database
- [x] Create authentication endpoints (register, login, JWT tokens)
- [x] Create user profile endpoints (CRUD operations)
- [x] Create summary endpoints (CRUD operations)
- [x] Create recording endpoints (CRUD operations)
- [x] Create analytics endpoints
- [x] Implement file upload handling for audio files
- [x] Add CORS configuration for React Native app

## Frontend Updates
- [x] Remove Firebase dependencies from package.json
- [x] Add axios for HTTP requests
- [x] Create new API service to replace firestoreService.ts
- [x] Update authentication flow to use Flask endpoints
- [x] Update all components using Firebase to use new API service
- [x] Update UserContext to handle JWT tokens
- [ ] Test all functionality with Flask backend

## Testing & Deployment
- [ ] Test user registration and login
- [ ] Test summary creation and retrieval
- [ ] Test recording upload and management
- [ ] Test analytics data
- [ ] Update any hardcoded Firebase references
- [ ] Clean up Firebase config files
