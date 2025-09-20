# Smart Attendance System Design Guidelines

## Design Approach: Reference-Based (Education Technology)
Drawing inspiration from modern educational platforms like Google Classroom, Canvas, and administrative dashboards like Notion and Linear for clean, professional interfaces.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Brand Primary: 220 85% 25% (Deep blue for trust and professionalism)
- Primary Light: 220 70% 40% (For hover states and accents)

**Supporting Colors:**
- Success: 142 76% 36% (For present status indicators)
- Warning: 38 92% 50% (For pending/late indicators)
- Error: 0 84% 60% (For absent status and alerts)
- Neutral Gray: 220 14% 96% (Background surfaces)
- Text Primary: 220 39% 11% (Main text)
- Text Secondary: 220 9% 46% (Supporting text)

### B. Typography
- **Primary Font:** Inter (Google Fonts) - Clean, professional
- **Headings:** Font weights 600-700, sizes from text-lg to text-3xl
- **Body Text:** Font weight 400-500, text-sm to text-base
- **UI Elements:** Font weight 500, text-xs to text-sm

### C. Layout System
**Spacing Units:** Consistent use of Tailwind units 2, 4, 6, 8, 12, 16
- **Container Padding:** p-6 to p-8 for main content areas
- **Component Spacing:** gap-4 to gap-6 between elements
- **Section Margins:** mb-8 to mb-12 between major sections

### D. Component Library

**Navigation:**
- Clean sidebar navigation with icons and labels
- Top navigation bar with user profile and notifications
- Breadcrumb navigation for deep pages

**Dashboard Cards:**
- Clean white cards with subtle shadows (shadow-sm)
- Rounded corners (rounded-lg)
- Clear typography hierarchy with icons

**Data Tables:**
- Striped rows for better readability
- Status badges with appropriate colors
- Action buttons in consistent styling
- Search and filter controls

**Forms:**
- Clean input fields with proper focus states
- File upload areas with drag-and-drop styling
- Form validation with clear error messaging

**Authentication Pages:**
- Centered layout with brand logo
- Clean form styling with social login options
- Professional color scheme maintaining brand consistency

**Face Recognition Interface:**
- Camera preview with overlay guidelines
- Real-time detection indicators
- Clear success/failure feedback

### E. Visual Hierarchy
- **Primary Actions:** Solid blue buttons with white text
- **Secondary Actions:** Outline buttons with blue borders
- **Status Indicators:** Colored badges (green/yellow/red) with consistent sizing
- **Data Visualization:** Clean charts using Chart.js with brand color scheme

### F. Responsive Design
- **Desktop:** Full sidebar navigation, multi-column layouts
- **Tablet:** Collapsible sidebar, adjusted card layouts
- **Mobile:** Bottom navigation, single-column stacks

## Key Pages Design Intent

**Dashboard:** Clean grid layout showcasing attendance statistics, recent activity, and quick actions

**Student Management:** Table-based layout with photo thumbnails, search functionality, and bulk actions

**Attendance Marking:** Camera interface with clear instructions and real-time feedback

**Reports:** Chart-heavy interface with filtering options and export capabilities

## Interaction Patterns
- Subtle hover effects on interactive elements
- Loading states for AI processing
- Toast notifications for user feedback
- Modal dialogs for confirmations and detailed views

This design system prioritizes clarity, professionalism, and ease of use while maintaining visual appeal appropriate for an educational technology platform.