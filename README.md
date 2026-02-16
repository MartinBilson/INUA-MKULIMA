# Inua Mkulima Subsidy Program

A premium React + TypeScript application for managing agricultural subsidy programs. Built with Vite, React Router, and Tailwind CSS.

## 🎯 Features

- **Multi-step Login Flow** (Username → Password)
- **Product Selection Dashboard** with real-time calculations
- **Shopping Cart System** with quantity management
- **OTP Verification** with countdown timer
- **Payment Success** confirmation
- **Transaction Receipt** generation
- **Transaction History** with filtering
- **Responsive Design** optimized for desktop and tablet

## 📸 Screenshots Flow

1. **Adobe1** - Username Entry
2. **Adobe2** - Password Entry  
3. **Adobe3** - Transaction Receipt
4. **Adobe4** - Logout Confirmation
5. **Adobe5** - Payment Summary with OTP
6. **Adobe6** - Product Selection (Empty State)
7. **Adobe7** - Product Selection (With Items)
8. **Adobe8** - Payment Success

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

\`\`\`bash
# Navigate to project directory
cd inua-mkulima

# Install dependencies
npm install

# Start development server
npm run dev
\`\`\`

The application will be available at `http://localhost:5173`

### Build for Production

\`\`\`bash
npm run build
npm run preview
\`\`\`

## 📁 Project Structure

\`\`\`
inua-mkulima/
├── src/
│   ├── components/        # Reusable components
│   ├── layouts/          # Layout components (DashboardLayout)
│   ├── pages/            # Page components
│   │   ├── Login.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Summary.tsx
│   │   ├── Success.tsx
│   │   ├── Transactions.tsx
│   │   ├── TransactionReceipt.tsx
│   │   └── Reports.tsx
│   ├── types/            # TypeScript type definitions
│   ├── App.tsx           # Main app component with routing
│   ├── main.tsx          # Application entry point
│   └── index.css         # Global styles with Tailwind
├── public/               # Static assets
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
\`\`\`

## 🎨 Design System

### Colors
- **Primary Green**: `#006838` (Co-op Green)
- **Primary Yellow**: `#F5A623` (Co-op Yellow)

### Typography
- System font stack for optimal performance
- Responsive sizing with Tailwind utilities

## 🔐 Authentication Flow

1. User enters username (e.g., "POS53110")
2. User enters password
3. Session stored in `sessionStorage`
4. Protected routes require valid session
5. Logout clears session and redirects to login

## 🛒 Product Flow

1. **Dashboard**: Select products from available list
2. **Cart**: Adjust quantities and review selections
3. **Summary**: Review order and enter OTP
4. **Success**: Confirmation with receipt download option

## 💾 Data Storage

- Session data stored in `sessionStorage`
- User information
- Selected products
- Cart state

## 🔧 Configuration

### Tailwind CSS
Custom theme configuration in `tailwind.config.js`:
- Extended colors (coop-green, coop-yellow)
- Custom utilities

### Vite
Fast development with HMR (Hot Module Replacement)

## 📝 Key Components

### Login Page
- Two-step authentication (username → password)
- Password visibility toggle
- Responsive split-screen design

### Dashboard
- Product catalog with add-to-cart
- Real-time cart updates
- Deduction calculations (60% subsidy)
- Wallet balance display

### Summary Page
- Order review table
- 6-digit OTP input with auto-focus
- Countdown timer with resend option
- Total calculations

### Success Page
- Payment confirmation
- Reference number generation
- Receipt download option

## 🎯 Business Logic

### Subsidy Calculation
\`\`\`typescript
deduction = total * 0.6  // 60% government subsidy
\`\`\`

### Product Structure
\`\`\`typescript
interface Product {
  id: string
  name: string
  price: number
  quantity?: number
}
\`\`\`

## 🧪 Testing Credentials

- **Username**: POS53110 (or any text)
- **Password**: Any password
- **OTP**: Any 6 digits

## 🚢 Deployment

### Netlify
\`\`\`bash
npm run build
# Deploy dist/ folder
\`\`\`

### Vercel
\`\`\`bash
npm run build
# Deploy with Vercel CLI
\`\`\`

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px  
- **Desktop**: > 1024px

## 🔍 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

Proprietary - Co-operative Bank of Kenya

## 👨‍💻 Developer Notes

### State Management
- React hooks (useState, useEffect)
- SessionStorage for persistence
- React Router for navigation

### Performance Optimizations
- Vite for fast builds
- Code splitting with React Router
- Tailwind CSS purging in production

### Code Quality
- TypeScript for type safety
- ESLint configuration
- Consistent formatting

## 🐛 Troubleshooting

### Issue: Blank page after login
**Solution**: Check sessionStorage is enabled in browser

### Issue: Styles not loading
**Solution**: Run `npm install` and restart dev server

### Issue: Build errors
**Solution**: Clear node_modules and reinstall
\`\`\`bash
rm -rf node_modules package-lock.json
npm install
\`\`\`

## 📞 Support

For technical support, contact the development team.

---

**Built with ❤️ for Kenyan Farmers**
