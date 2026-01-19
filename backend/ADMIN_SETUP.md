# Admin Account Setup & Login Guide

## 📋 Admin Credentials

```
EMAIL: admin@wtcoin55.com
PASSWORD: Admin@2026$ecure
```

---

## 🚀 Setup Instructions

### Method 1: Using Node Script (Recommended)

1. Open PowerShell in backend folder:

```bash
cd c:\Users\chali\Desktop\Client\wtcoin55-express-backend-main
```

2. Run the create-admin script:

```bash
node create-admin.js
```

3. Output should show:

```
🔗 Connecting to MongoDB...
✅ Connected to MongoDB
✅ Admin account created successfully!
📧 Email: admin@wtcoin55.com
🔐 Password: Admin@2026$ecure

👉 Login at: http://localhost:3000/admin-login
```

---

### Method 2: MongoDB Compass (Manual)

1. Open MongoDB Compass
2. Go to `trade` database → `users` collection
3. Click **+ INSERT DOCUMENT**
4. Paste this JSON:

```json
{
  "_id": {
    "$oid": "507f1f77bcf86cd799439011"
  },
  "email": "admin@wtcoin55.com",
  "password": "Admin@2026$ecure",
  "isAdmin": true,
  "emailVerified": true,
  "phoneVerified": false,
  "refCode": "ADMIN001",
  "firstDeposit": false,
  "kycVerified": true,
  "status": "active",
  "createdAt": {
    "$date": "2026-01-11T00:00:00.000Z"
  },
  "updatedAt": {
    "$date": "2026-01-11T00:00:00.000Z"
  }
}
```

5. Click **Insert**

---

## 🔐 Admin Login

**URL:** `http://localhost:3000/admin-login`

**Steps:**

1. Go to admin login page
2. Enter Email: `admin@wtcoin55.com`
3. Enter Password: `Admin@2026$ecure`
4. Click Login
5. Redirect to Admin Dashboard: `http://localhost:3000/(admin-portal)_x23p9`

---

## 📍 Admin Portal Features

### Sidebar Menu (Left):

- 📊 Dashboard
- 👥 Users
- 📋 Orders
- 💰 Withdrawals
- ✅ KYC Verification
- 🎖️ VIP Tiers
- 💳 Balances
- 📤 Transfers
- 📝 Activity Logs

---

## 🔗 Backend Admin Routes

All admin routes require authentication token in header:

```
quantumaccesstoken: <token>
```

### Available Endpoints:

**User Management:**

- `GET /api/admin/users` - Get all users
- `GET /api/admin/users/:id` - Get user details
- `PUT /api/admin/users/:id/balance` - Update user balance
- `PUT /api/admin/users/:id/status` - Update user status

**Withdrawals:**

- `GET /api/admin/withdrawal-requests` - Get withdrawal requests
- `PUT /api/admin/withdrawal/:id/approve` - Approve withdrawal
- `PUT /api/admin/withdrawal/:id/reject` - Reject withdrawal

**KYC:**

- `GET /api/admin/kyc-verifications` - Get KYC requests
- `PUT /api/admin/kyc/:id/approve` - Approve KYC
- `PUT /api/admin/kyc/:id/reject` - Reject KYC

**VIP Management:**

- `GET /api/admin/vip-tiers` - Get VIP tiers
- `PUT /api/admin/users/:id/vip` - Update user VIP tier

**System:**

- `GET /api/admin/balance` - Get total balance
- `GET /api/admin/logs` - Get activity logs
- `GET /api/admin/transfers` - Get all transfers

---

## ⚙️ Configuration

### Frontend (.env)

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Backend (.env)

```env
MONGO_URI=mongodb://localhost:27017/trade
PORT=5000
EMAIL_USERNAME=chali.94063@gmail.com
EMAIL_PASSWORD=<your_app_password>
ADMIN_EMAIL=admin@wtcoin55.com
```

---

## 🐛 Troubleshooting

**Problem:** 401 Unauthorized on admin requests

- **Solution:** Check if token is being sent with header `quantumaccesstoken`

**Problem:** Admin account not found

- **Solution:** Run `node create-admin.js` or insert manually in Compass

**Problem:** Cannot access admin portal

- **Solution:**
  1. Ensure backend is running: `npm run dev` (port 5000)
  2. Ensure frontend is running: `npm run dev` (port 3000)
  3. Check if `isAdmin: true` in user database

---

## 📝 Notes

- Admin password is stored in plain text in database (for dev environment)
- In production, use bcrypt hashing
- Admin account is global - only one admin needed for testing
- All admin actions are logged in activity logs

---

**Created:** January 11, 2026
**Last Updated:** January 11, 2026
