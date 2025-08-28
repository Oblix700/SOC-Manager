
# Firebase Studio - School of Cookery Manager

This is a Next.js application designed to manage courses, recipes, and inventory for a culinary school.

## Getting Started: Connecting to Firebase

To run this application, you must first create a Firebase project and connect it. Follow these steps carefully.

### Step 1: Create a Firebase Project

1.  Go to the [Firebase Console](https://console.firebase.google.com/).
2.  Click **"Add project"** and give it a name (e.g., `cookery-school-manager`).
3.  Follow the on-screen steps. You can disable Google Analytics for this project.

### Step 2: Create a Firestore Database

1.  From your new project's dashboard, go to the **Build > Firestore Database** section.
2.  Click **"Create database"**.
3.  Select to start in **Test mode**. This is crucial for development.
4.  Choose a location and click **"Enable"**.

### Step 3: Enable Email/Password Authentication

1.  In the **Build** menu, go to **Authentication**.
2.  Click the **"Get started"** button.
3.  In the **Sign-in method** tab, select **Email/Password** from the list and enable it.

### Step 4: Get Your Firebase Configuration

1.  In your project's **Project settings** (click the ⚙️ gear icon), find the "Your apps" section.
2.  Click the **web icon (</>)** to register a new web app.
3.  Give it a nickname and click **"Register app"**.
4.  You will be shown a `firebaseConfig` object with your project's keys. **Copy these values.**

### Step 5: Create Your `.env` File

Create a file named `.env` in the root of your project and paste the following content into it. Replace the `YOUR_..._HERE` placeholders with the actual values you copied from the `firebaseConfig` object in the previous step.

```
# ===================================================
# Firebase Configuration
# Found in your Firebase project settings:
# Project Settings > General > Your apps > Web app
# ===================================================
NEXT_PUBLIC_FIREBASE_API_KEY="YOUR_API_KEY_HERE"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="YOUR_AUTH_DOMAIN_HERE"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="YOUR_PROJECT_ID_HERE"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="YOUR_STORAGE_BUCKET_HERE"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="YOUR_MESSAGING_SENDER_ID_HERE"
NEXT_PUBLIC_FIREBASE_APP_ID="YOUR_APP_ID_HERE"
NEXT_AUSTH_URL="http://localhost:3000"


# ===================================================
# Google Generative AI (Gemini) API Key
# You can get this from Google AI Studio:
# https://aistudio.google.com/app/apikey
# ===================================================
GEMINI_API_KEY="YOUR_GEMINI_API_KEY_HERE"

# ===================================================
# Firebase Admin SDK Service Account (for seeding)
# Go to Firebase > Project Settings > Service Accounts
# Click "Generate new private key" and paste the JSON content here.
# IMPORTANT: Wrap the entire JSON in single quotes.
# ===================================================
FIREBASE_SERVICE_ACCOUNT='YOUR_SERVICE_ACCOUNT_JSON_HERE'
```

### Step 6: Seed Your Database

Once your `.env` file is set up with your real keys, you can populate your database with initial data by running the following command in the terminal:

```bash
npm run db:seed
```
# SOC-Manager
