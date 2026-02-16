# ⚡ Quick Start Guide

## 🚀 Get Running in 3 Minutes

### Step 1: Install Dependencies (1 minute)
\`\`\`bash
cd inua-mkulima
npm install
\`\`\`

### Step 2: Start Development Server (30 seconds)
\`\`\`bash
npm run dev
\`\`\`

### Step 3: Open Browser (30 seconds)
Open: **http://localhost:5173**

---

## 🎯 Testing the Application

### Login Flow
1. **Username**: Type any text (e.g., "POS53110")
2. **Password**: Type any password
3. You'll be redirected to the dashboard

### Product Selection Flow
1. Click products from the left panel using the **+** button
2. Products appear in "Selected Products" panel on the right
3. Adjust quantities using the input boxes
4. Watch total deductions calculate automatically
5. Click **"Deduct X.XX Kes"** button at bottom

### Payment Flow
1. Review your order on Summary page
2. Enter any 6-digit OTP (e.g., 123456)
3. Click **"Pay X.XX Kes"** button
4. See success confirmation

### Additional Features
- **Transactions**: View transaction history
- **Receipt**: Click "View Receipt" on any transaction
- **Logout**: Click logout button in top right

---

## 📁 Project Overview

\`\`\`
src/
├── pages/
│   ├── Login.tsx           # 2-step login (username → password)
│   ├── Dashboard.tsx       # Product selection with cart
│   ├── Summary.tsx         # Order review + OTP entry
│   ├── Success.tsx         # Payment confirmation
│   ├── Transactions.tsx    # Transaction list
│   ├── TransactionReceipt.tsx  # Printable receipt
│   └── Reports.tsx         # Reports placeholder
├── layouts/
│   └── DashboardLayout.tsx # Main layout with sidebar
├── types/
│   └── index.ts           # TypeScript interfaces
└── App.tsx                # Routing configuration
\`\`\`

---

## 🎨 Key Features Implemented

✅ **Adobe 1-2**: Two-step login (username → password)  
✅ **Adobe 3**: Transaction receipt with headers and logos  
✅ **Adobe 4**: Logout confirmation modal  
✅ **Adobe 5**: Payment summary with OTP verification  
✅ **Adobe 6**: Product selection (empty state)  
✅ **Adobe 7**: Product selection with items and calculations  
✅ **Adobe 8**: Payment success confirmation  

---

## 🔧 Common Commands

| Command | Description |
|---------|-------------|
| \`npm run dev\` | Start development server |
| \`npm run build\` | Build for production |
| \`npm run preview\` | Preview production build |

---

## 📱 Test Credentials

- **Any Username**: e.g., "POS53110", "dealer123", etc.
- **Any Password**: No validation currently
- **Any 6-digit OTP**: e.g., "123456", "000000", etc.

---

## 🎯 User Flow Map

\`\`\`
Login (Username) 
    ↓
Login (Password)
    ↓
Dashboard (Product Selection)
    ↓
Summary (OTP Verification)
    ↓
Success (Confirmation)
    ↓
[Back to Dashboard OR View Receipt]
\`\`\`

---

## 💡 Pro Tips

1. **Session Storage**: User session persists in browser until logout
2. **Hot Reload**: Changes auto-reload in dev mode
3. **Responsive**: Test on mobile by accessing network URL shown in terminal
4. **Receipt**: Use Ctrl+P / Cmd+P to print receipts
5. **Navigation**: Use browser back button or in-app navigation

---

## 🐛 Quick Troubleshooting

**Problem**: Page is blank  
**Solution**: Check browser console (F12), likely a JavaScript error

**Problem**: Styles look broken  
**Solution**: Make sure Tailwind CSS is loading. Run \`npm install\` again

**Problem**: Can't login  
**Solution**: Just type anything - there's no validation currently

**Problem**: OTP not working  
**Solution**: Type any 6 digits - validation is placeholder only

---

## 📞 Need Help?

1. Check **README.md** for detailed documentation
2. Check **DEPLOYMENT.md** for deployment guides
3. Review code comments in source files
4. Contact development team

---

## 🎓 Learning the Codebase

**Start Here**:
1. \`src/App.tsx\` - See routing structure
2. \`src/pages/Login.tsx\` - Understand state management
3. \`src/pages/Dashboard.tsx\` - See cart logic
4. \`src/types/index.ts\` - Learn data structures

**Key Concepts**:
- React Router for navigation
- useState for state management
- sessionStorage for persistence
- Tailwind CSS for styling
- TypeScript for type safety

---

**Happy Coding! 🌾**
