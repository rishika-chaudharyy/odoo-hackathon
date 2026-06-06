# Running VendorBridge ERP

Follow these steps to get the project up and running on your local machine.

## Prerequisites
- Node.js (v18 or higher)
- MySQL Server
- npm or yarn

## 1. Backend Setup
1. Navigate to the server directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables:
   - Update `.env` with your MySQL credentials:
     `DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/vendorbridge"`
4. Initialize Database:
   ```bash
   npx prisma migrate dev --name init
   npx prisma generate
   ```
5. Start the server:
   ```bash
   npm run dev
   ```
   The backend will be running at `http://localhost:5000`.

## 2. Frontend Setup
1. Navigate to the client directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

## 3. Usage
- **Auth**: Register on the `/signup` page.
- **Roles**: Test different flows by creating users with ADMIN, PROCUREMENT_OFFICER, and VENDOR roles.
- **Workflow**: Create RFQ -> Submit Quotation -> Compare -> Approve -> PO -> Download PDF.
