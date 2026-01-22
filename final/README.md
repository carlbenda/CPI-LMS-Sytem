# Cumilla Polytechnic Institute - Frontend UI System

A modern, professional frontend UI system for Cumilla Polytechnic Institute's academic and administrative automation. Built with **Bootstrap 5** only, featuring three distinct panels for Admin, Instructor, and Student roles.

---

## 🎨 Features

✅ **Modern & Professional Design** - Government + academic aesthetic  
✅ **Role-Based Theming** - Distinct colors for Admin, Instructor, Student  
✅ **Fully Responsive** - Mobile-first design with bottom navigation  
✅ **Smooth Animations** - Page transitions, card hovers, micro-interactions  
✅ **Bootstrap 5 Only** - No external UI frameworks  
✅ **Laravel Blade Compatible** - Ready for backend integration  

---

## 📁 Project Structure

```
WEb app/
├── assets/
│   ├── css/
│   │   ├── base.css               # Variables, typography, utilities
│   │   ├── animations.css         # Transitions and animations
│   │   ├── components.css         # UI components (cards, buttons, forms)
│   │   └── layouts.css            # Sidebar, navbar, page layouts
│   ├── js/
│   │   ├── app.js                 # Global utilities and interactions
│   │   └── exam.js                # MCQ exam interface logic
│   └── img/
│       └── logo.png               # Institute logo
├── pages/
│   ├── auth/
│   │   ├── login.html             # Login page with role selection
│   │   └── forgot-password.html  # Password recovery
│   ├── admin/
│   │   ├── dashboard.html         # Admin dashboard
│   │   └── [other admin pages]   # Department, students, etc.
│   ├── instructor/
│   │   ├── dashboard.html         # Instructor dashboard
│   │   ├── take-attendance.html   # Attendance marking interface
│   │   └── [other instructor pages]
│   └── student/
│       ├── dashboard.html         # Student dashboard
│       ├── exam-participate.html  # MCQ exam interface
│       └── [other student pages]
└── README.md
```

---

## 🎨 Color Themes

### Admin Panel
- **Primary**: Deep Navy (#1a2a6c, #2d4a9e)
- **Accent**: Orange (#ff6600)
- **Use**: Authority, administrative control

### Instructor Panel
- **Primary**: Blue (#2563eb, #3b82f6)
- **Accent**: Teal (#14b8a6)
- **Use**: Professional, teaching-focused

### Student Panel
- **Primary**: Light Blue (#0ea5e9, #38bdf8)
- **Accent**: Green (#10b981)
- **Use**: Friendly, accessible, mobile-optimized

---

## 🚀 Getting Started

### Option 1: Open HTML Files Directly
Simply open any HTML file in a modern web browser (Chrome, Firefox, Edge).

**Start with:**
- Authentication: `pages/auth/login.html`
- Admin Dashboard: `pages/admin/dashboard.html`
- Instructor Dashboard: `pages/instructor/dashboard.html`
- Student Dashboard: `pages/student/dashboard.html`

### Option 2: Use Local Server
For better testing with routing:

```bash
# Using Python
python -m http.server 8000

# Using PHP
php -S localhost:8000

# Using Node.js (with http-server)
npx http-server -p 8000
```

Then visit: `http://localhost:8000/pages/auth/login.html`

---

## 🔌 Laravel Blade Integration

The HTML files are designed to be easily converted to Laravel Blade templates:

### 1. **Convert to Blade Files**
```bash
# Rename .html to .blade.php
mv pages/admin/dashboard.html resources/views/admin/dashboard.blade.php
```

### 2. **Update Asset Paths**
Replace relative paths with Laravel asset helpers:

```html
<!-- Before -->
<link rel="stylesheet" href="../../assets/css/base.css">

<!-- After -->
<link rel="stylesheet" href="{{ asset('css/base.css') }}">
```

### 3. **Add CSRF Tokens**
Forms already include CSRF token placeholders:

```html
{{-- @csrf --}}  <!-- Remove comment marks -->
```

### 4. **Dynamic Data Integration**
Replace placeholder content with Blade directives:

```html
<!-- Static placeholder -->
<div class="stat-value counter" data-target="2847">0</div>

<!-- Dynamic Blade -->
<div class="stat-value counter" data-target="{{ $totalStudents }}">0</div>
```

### 5. **Create Layout Files**
Extract common elements (sidebar, navbar, footer) into Blade layouts:

```php
<!-- resources/views/layouts/admin.blade.php -->
@yield('content')
```

---

## 📱 Key Features by Panel

### Admin Panel
- **Dashboard**: Stats cards, enrollment charts, recent activities
- **Management**: Departments, sessions, semesters, classes, courses
- **Users**: Instructor and student management
- **Operations**: Attendance overview, exam setup, results
- **Settings**: Roles and permissions

### Instructor Panel
- **Dashboard**: Today's schedule, assigned courses, quick actions
- **Attendance**: Step-by-step attendance marking with present/absent toggles
- **Exams**: Create exams, question bank, result entry
- **Communication**: Post notices and announcements

### Student Panel
- **Dashboard**: Attendance percentage, course-wise stats, upcoming exams
- **Attendance**: View course-wise attendance with progress bars
- **Exams**: Full-screen MCQ interface with timer and navigation
- **Results**: Semester-wise results and CGPA
- **Mobile**: Bottom navigation for mobile devices

---

## 🎯 Critical Components

### 1. **Attendance Taking** (`instructor/take-attendance.html`)
- Selection flow: Course → Class → Date
- Student list with photo and roll number
- Present/Absent toggle buttons
- Bulk select (All Present/All Absent)
- Color-coded status (Green = Present, Red = Absent)
- Real-time count updates
- Confirmation before submit

### 2. **MCQ Exam Interface** (`student/exam-participate.html`)
- Full-screen layout (no sidebar during exam)
- Countdown timer with color warnings
- Question display with radio options
- Question navigation panel (30-question grid)
- Status indicators (Answered/Unanswered/Marked for Review)
- Auto-submit on timer end
- Browser refresh warning

---

## 🎨 Animation System

Custom animations include:

- **Page Load**: Fade-in, slide-in effects
- **Cards**: Hover lift with shadow
- **Buttons**: Ripple effect, glow on hover
- **Counters**: Animated number counting
- **Loading**: Skeleton screens
- **Notifications**: Toast slide-in animations
- **Modal**: Scale-in entrance

All animations respect `prefers-reduced-motion` for accessibility.

---

## 📐 Responsive Breakpoints

- **Mobile**: < 576px (Bottom navigation for students)
- **Tablet**: 576px - 991px (Collapsible sidebar)
- **Desktop**: ≥ 992px (Full sidebar shown)
- **Large**: ≥ 1200px (Expanded layouts)

---

## 🛠️ Customization

### Changing Colors
Edit CSS variables in `assets/css/base.css`:

```css
:root {
  --admin-primary: #1a2a6c;
  --admin-accent: #ff6600;
  /* Update other theme colors */
}
```

### Adding New Pages
1. Copy an existing page as template
2. Update sidebar navigation
3. Modify content section
4. Test responsiveness

### Custom Components
Add new component styles to `assets/css/components.css`

---

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## 📄 License

© 2025 Cumilla Polytechnic Institute. All rights reserved.

---

## 💡 Tips for Backend Integration

1. **Move assets** to Laravel's `public/` directory
2. **Create Blade layouts** for each user role
3. **Use route helpers** for navigation links
4. **Implement middleware** for role-based access
5. **Add authentication** using Laravel's built-in auth
6. **Connect forms** to backend routes
7. **Replace placeholders** with database queries
8. **Add validation** to all form submissions

---

## 🎓 Example Laravel Routes

```php
// Admin routes
Route::prefix('admin')->middleware(['auth', 'role:admin'])->group(function () {
    Route::get('/dashboard', [AdminController::class, 'dashboard']);
    Route::resource('students', StudentController::class);
    Route::resource('instructors', InstructorController::class);
});

// Instructor routes
Route::prefix('instructor')->middleware(['auth', 'role:instructor'])->group(function () {
    Route::get('/dashboard', [InstructorController::class, 'dashboard']);
    Route::get('/attendance/take', [AttendanceController::class, 'take']);
    Route::post('/attendance/submit', [AttendanceController::class, 'submit']);
});

// Student routes
Route::prefix('student')->middleware(['auth', 'role:student'])->group(function () {
    Route::get('/dashboard', [StudentController::class, 'dashboard']);
    Route::get('/exam/{id}', [ExamController::class, 'participate']);
    Route::post('/exam/{id}/submit', [ExamController::class, 'submit']);
});
```

---

## 📞 Support

For questions or issues with this frontend system, refer to the comments in the code files. Each component includes integration notes for Laravel Blade implementation.

**Happy Coding! 🚀**
