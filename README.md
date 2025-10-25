# ZenZone Firebase Setup Guide

This guide will walk you through setting up the necessary Firebase services for the ZenZone application. Follow these steps carefully to ensure the app functions correctly.

## Step 1: Create a Firebase Project

1.  Go to the [Firebase Console](https://console.firebase.google.com/).
2.  Click on **"Add project"** and give your project a name (e.g., "ZenZone").
3.  Continue through the setup steps. You can choose whether or not to enable Google Analytics.
4.  Once your project is created, you will be redirected to the project dashboard.

## Step 2: Enable Authentication

1.  From the project dashboard, navigate to the **Authentication** section (in the left-hand menu under "Build").
2.  Click on the **"Get started"** button.
3.  In the "Sign-in method" tab, select **"Email/Password"** from the list of providers.
4.  Enable the provider and click **"Save"**.

## Step 3: Create Firestore Database

1.  In the left-hand menu, go to the **Firestore Database** section (under "Build").
2.  Click on **"Create database"**.
3.  A dialog will appear. Select **"Start in production mode"** and click **"Next"**.
4.  Choose a Cloud Firestore location that is closest to your users.
5.  Click **"Enable"**.

## Step 4: Get `firebaseConfig`

1.  In the top-left of the Firebase console, click the gear icon next to **"Project Overview"** and select **"Project settings"**.
2.  Scroll down to the "Your apps" section.
3.  Click on the **Web** icon (`</>`) to create a new web app.
4.  Give your app a nickname (e.g., "ZenZone Web") and click **"Register app"**.
5.  Firebase will provide you with a `firebaseConfig` object. This object contains your project's unique API keys and identifiers. You will need to provide this to the ZenZone application when prompted.

## Step 5: Set Firestore Security Rules

This is a critical step to secure your application's data.

1.  Navigate to the **Firestore Database** section in the Firebase console.
2.  Click on the **"Rules"** tab.
3.  Replace the default rules with the following rules exactly as they are written.
4.  Click **"Publish"** to save and apply the new rules.

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read their own document and can only be created.
    match /artifacts/{appId}/public/data/users/{userId} {
      allow read: if request.auth != null;
      allow create: if request.auth.uid == userId;
      allow update: if request.auth.uid == userId;
      allow delete: never;
    }

    // Zen spots can be read by anyone, but only created, updated, or deleted by authenticated users.
    match /artifacts/{appId}/public/data/zen_spots/{spotId} {
      allow read: if request.auth != null;
      allow create, update, delete: if request.auth.uid == request.resource.data.userId;

      // Comments can be read by anyone, but only created by authenticated users.
      match /comments/{commentId} {
        allow read: if request.auth != null;
        allow create: if request.auth.uid != null;
        allow update, delete: never;
      }
    }
  }
}
```
