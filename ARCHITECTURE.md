# SmartAttend Architecture & Design

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                        │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ Admin Panel  │  │ Teacher Panel │  │ Login Page   │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    COMPONENT LAYER                           │
│                                                               │
│  ┌─────────────┐  ┌──────────────┐  ┌─────────────┐       │
│  │  Sidebar    │  │   Topbar     │  │  Cards      │       │
│  │  Navigation │  │  User Menu   │  │  Tables     │       │
│  │  Auth Guard │  │  Theme       │  │  Charts     │       │
│  └─────────────┘  └──────────────┘  └─────────────┘       │
└─────────────────────────────────────────────────────────────┘
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    STATE MANAGEMENT                          │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ AuthContext  │  │ ThemeContext │  │ ToastContext │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│                    + localStorage                           │
└─────────────────────────────────────────────────────────────┘
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   SERVICE LAYER                              │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ dataService  │  │ storage.js   │  │ utils.js     │     │
│  │ (Business    │  │ (localStorage)  │  │ (Helpers)   │     │
│  │  Logic)      │  │              │  │              │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   FIREBASE LAYER                             │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ Firebase     │  │ Firestore    │  │ Storage      │     │
│  │ Auth         │  │ Database     │  │ (Optional)   │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

## Design Patterns

### 1. Context-Based State Management

```
AuthContext
├── user (current user info)
├── loading (auth state)
├── signIn() method
├── logout() method
└── resetPassword() method

ThemeContext
├── theme (dark/light)
└── toggleTheme() method

ToastContext
├── toast() method (notifications)
└── Auto-dismiss after 3s
```

### 2. Custom Hooks

```
useCollection()
├── Fetches data from Firebase/localStorage
├── Provides CRUD operations
├── Real-time updates
└── Error handling

useAuth()
├── Access current user
└── Authentication methods

useTheme()
├── Access theme state
└── Toggle theme
```

### 3. Protected Route Pattern

```
ProtectedRoute Component
├── Check if user authenticated
├── Check if user has required role
├── Show loading state
└── Redirect to login if not authorized
```

## Data Flow

### Attendance Session Creation

```
Teacher selects class
        ↓
Starts attendance session
        ↓
System loads students (default present)
        ↓
Teacher marks absents (if any)
        ↓
Teacher confirms & submits
        ↓
System validates (no duplicates)
        ↓
Saves to Firestore/localStorage
        ↓
Creates audit log
        ↓
Shows success notification
```

### Role-Based Access Control

```
User logs in
        ↓
Firebase Auth provides user
        ↓
AuthContext fetches user role
        ↓
App decides dashboard based on role
        ↓
Route protection enforces permissions
        ↓
Components render role-specific features
```

## Component Hierarchy

```
App
├── Login (public)
└── AppLayout (protected)
    ├── Sidebar
    │   └── Navigation links (role-based)
    ├── Topbar
    │   ├── Search
    │   ├── Theme toggle
    │   ├── Notifications
    │   └── User menu
    └── Main Content (Outlet)
        ├── AdminDashboard
        │   ├── StatCards
        │   ├── Charts
        │   ├── RecentSessions
        │   └── ActivityLog
        ├── TeacherDashboard
        ├── Students
        │   └── DataTable + CRUD forms
        ├── Teachers
        │   └── DataTable + CRUD forms
        ├── Attendance
        │   └── Session + Roster
        ├── Reports
        │   └── Filtered table + exports
        ├── Analytics
        │   └── Multiple charts
        └── Settings
            └── Profile + Security
```

## State Management Flow

### Authentication State

```javascript
// Persisted in localStorage and React state
{
  user: {
    id: "uid",
    email: "user@email.com",
    name: "User Name",
    role: "admin" | "teacher",
    department: "...",
    subject: "...",
    status: "Active"
  },
  loading: boolean,
  
  methods: {
    signIn(email, password),
    logout(),
    resetPassword(email)
  }
}
```

### Theme State

```javascript
{
  theme: "dark" | "light",
  toggleTheme()
}
```

### Toast Notifications

```javascript
{
  toast(message, type) // type: 'success', 'error', 'info'
}
```

## Data Layer Strategy

### With Firebase
- Uses Firestore for persistent storage
- Real-time subscriptions for live updates
- Firebase Auth for authentication
- Security rules for access control

### Without Firebase (Demo Mode)
- Uses localStorage for persistence
- In-memory state for temporary data
- Demo user credentials (admin@/teacher@)
- Pre-seeded mock data

## API Design

### DataService

```javascript
// Collections
listCollection(name) → Promise<Array>
createItem(name, payload) → Promise<Item>
updateItem(name, id, payload) → Promise<Item>
deleteItem(name, id) → Promise<void>

// Special
createAttendanceSession({session, records, actor})
hasDuplicateSession(sessions, session) → boolean
```

### Storage

```javascript
// localStorage wrapper
localStore.list(name) → Array
localStore.create(name, payload) → Item
localStore.update(name, id, payload) → Item
localStore.remove(name, id) → void
localStore.reset() → void
```

## Security Architecture

### Authentication
- Firebase Authentication (Email/Password)
- Fallback to localStorage (demo mode)
- Protected routes with role checking
- Logout clears user state and localStorage

### Authorization
- Role-based access control (RBAC)
- Admin vs Teacher routes
- Component-level permission checks
- API-level validation (Firestore rules)

### Data Protection
- Environment variables for secrets
- No sensitive data in localStorage (except user.id)
- Firestore rules enforce access
- Device metadata for audit trails
- Timestamps for all records

## Performance Optimizations

### Code Splitting
- Route-based code splitting (automatic with Vite)
- Lazy loading of charts and tables
- Dynamic imports for heavy libraries

### Bundle Size
- TailwindCSS PurgeCSS removes unused styles
- Tree-shaking removes unused code
- Minification and compression
- Expected bundle: ~400-500KB

### Runtime Performance
- useCallback to prevent unnecessary re-renders
- useMemo to cache expensive calculations
- Virtual scrolling for large lists (TanStack Table)
- Debounced search inputs
- Pagination for large datasets

### Caching Strategy
- localStorage caching of user data
- IndexedDB option for offline support
- Browser cache for static assets
- CDN delivery (Vercel/Firebase)

## Testing Strategy

### Unit Tests
- Component rendering
- Context hooks
- Utility functions

### Integration Tests
- Authentication flow
- CRUD operations
- Data sync between components

### E2E Tests
- Login to attendance submission
- Admin panel navigation
- Report generation

## Error Handling

### Authentication Errors
```
User enters wrong password
        ↓
Toast shows error message
        ↓
User remains on login page
```

### Data Errors
```
Save fails (network/validation)
        ↓
Toast shows error message
        ↓
Form data preserved
        ↓
User can retry or reset
```

### Firestore Errors
```
Firebase unavailable
        ↓
App falls back to localStorage
        ↓
Shows notification to user
        ↓
Data syncs when Firebase available
```

## Scalability Considerations

### Database
- Firestore auto-scales to millions of documents
- Composite indexes created for heavy queries
- Data archival strategy for old records

### UI
- Virtual scrolling for large lists
- Pagination limits results
- Debounced search to reduce queries
- Selective field fetching

### Authentication
- Lightweight JWT tokens
- Session timeout handling
- Automatic token refresh

## Accessibility (A11y)

### Implemented
- Semantic HTML elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast compliance
- Focus management in modals

### Future Improvements
- Screen reader testing
- Keyboard-only navigation testing
- WCAG 2.1 AA compliance audit

## Internationalization (i18n)

Currently English-only. For multi-language support:
- Use i18n library (next-i18next, react-i18next)
- Extract strings to translation files
- Support multiple date/number formats
- RTL support for Arabic/Hebrew

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: Same as desktop

---

This architecture provides a scalable, maintainable, and secure foundation for the SmartAttend application.
