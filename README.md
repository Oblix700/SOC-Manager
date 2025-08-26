# Firebase Studio - School of Cookery Manager

This is a Next.js application designed to manage courses, recipes, and inventory for a culinary school.

## Getting Started

To run this application and connect it to your Firebase project, you need to create an environment file with your project's specific configuration keys.

### 1. Create the Environment File

Create a new file named `.env` in the root of your project.

### 2. Add Firebase and AI Configuration

Copy the following text into your new `.env` file and replace the placeholder values with the actual keys from your Firebase project settings and Google Cloud.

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
NEXT_AUSTH_URL="YOUR_DEPLOYED_URL_HERE"


# ===================================================
# Google Generative AI (Gemini) API Key
# Found in Google AI Studio or Google Cloud Console:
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

### 3. First Run

Once your `.env` file is set up, you can seed the database by navigating to the **Admin -> Seed Database** page in the application and clicking the "Start Seeding" button.

```
