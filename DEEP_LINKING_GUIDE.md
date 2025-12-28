# Deep Linking Integration Guide

This guide will walk you through setting up deep linking in your Expo app so that users can share links that open your app directly to specific screens.

## 📋 Table of Contents
1. [Overview](#overview)
2. [What's Already Configured](#whats-already-configured)
3. [How Deep Linking Works](#how-deep-linking-works)
4. [Testing Deep Links](#testing-deep-links)
5. [Advanced Configuration](#advanced-configuration)
6. [Troubleshooting](#troubleshooting)

---

## 🎯 Overview

Deep linking allows your app to be opened from a URL, either:
- **Custom URL Scheme**: `myexpoapp://profile` (works on device)
- **Universal Links (iOS)**: `https://yourapp.com/profile` (works from web)
- **App Links (Android)**: `https://yourapp.com/profile` (works from web)

---

## ✅ What's Already Configured

### 1. **Package Dependencies**
- ✅ `expo-linking` is already installed (version ~8.0.9)
- ✅ `expo-router` handles routing automatically

### 2. **app.json Configuration**
- ✅ URL Scheme: `myexpoapp` (configured in `app.json`)
- ✅ Bundle Identifier (iOS): `com.pranjai.MyExpoApp`
- ✅ Package Name (Android): `com.pranjai.MyExpoApp`

### 3. **Code Implementation**
- ✅ Deep link handler added to `app/_layout.tsx`
- ✅ Profile screen can generate and share deep links
- ✅ Automatic navigation handling via Expo Router

---

## 🔧 How Deep Linking Works

### Step 1: Understanding URL Formats

Your app uses Expo Router, which automatically handles deep links. The URL format is:

```
myexpoapp:///(drawer)/(tabs)/Profile
```

Or with query parameters:
```
myexpoapp:///(drawer)/(tabs)/Profile?userId=123&name=John
```

### Step 2: Generating Deep Links

In your Profile component (`app/(drawer)/(tabs)/Profile.tsx`), deep links are generated using:

```typescript
import * as Linking from 'expo-linking';

const deepLinkUrl = Linking.createURL('/(drawer)/(tabs)/Profile', {
  scheme: 'myexpoapp',
});
```

This creates: `myexpoapp:///(drawer)/(tabs)/Profile`

### Step 3: Sharing Deep Links

The Profile screen includes a "Share Profile" button that:
1. Generates a deep link URL
2. Opens the native share sheet
3. Allows users to share via SMS, email, social media, etc.

### Step 4: Handling Deep Links

When someone clicks a shared link:

1. **If app is closed**: The app opens and navigates to the specified screen
2. **If app is open**: The app navigates to the specified screen (handled in `_layout.tsx`)

Expo Router automatically handles the navigation based on the URL path.

---

## 🧪 Testing Deep Links

### Method 1: Testing on iOS Simulator

1. **Open Terminal** and run:
   ```bash
   xcrun simctl openurl booted "myexpoapp:///(drawer)/(tabs)/Profile"
   ```

2. **Or use Safari on Simulator**:
   - Open Safari
   - Type in address bar: `myexpoapp:///(drawer)/(tabs)/Profile`
   - Press Enter

### Method 2: Testing on Android Emulator

1. **Open Terminal** and run:
   ```bash
   adb shell am start -W -a android.intent.action.VIEW -d "myexpoapp:///(drawer)/(tabs)/Profile" com.pranjai.MyExpoApp
   ```

2. **Or use ADB**:
   ```bash
   adb shell am start -a android.intent.action.VIEW -d "myexpoapp:///(drawer)/(tabs)/Profile"
   ```

### Method 3: Testing on Physical Device

#### iOS:
1. Open **Notes** app
2. Type: `myexpoapp:///(drawer)/(tabs)/Profile`
3. Tap the link
4. Your app should open to the Profile screen

#### Android:
1. Open **Messages** or any app with a text field
2. Type: `myexpoapp:///(drawer)/(tabs)/Profile`
3. Long-press the link and select "Open with MyExpoApp"

### Method 4: Using the Share Button

1. Open your app
2. Navigate to Profile screen
3. Tap "Share Profile" button
4. Share via any method (Messages, Email, etc.)
5. Open the shared link on another device

---

## 🚀 Advanced Configuration

### Adding Query Parameters

To pass data via deep links:

```typescript
// Generate link with parameters
const deepLinkUrl = Linking.createURL('/(drawer)/(tabs)/Profile', {
  scheme: 'myexpoapp',
  queryParams: {
    userId: '123',
    name: 'John Doe',
  },
});
// Result: myexpoapp:///(drawer)/(tabs)/Profile?userId=123&name=John%20Doe
```

### Reading Query Parameters

In your Profile component:

```typescript
import { useLocalSearchParams } from 'expo-router';

const Profile = () => {
  const { userId, name } = useLocalSearchParams();
  
  // Use the parameters
  console.log('User ID:', userId);
  console.log('Name:', name);
  
  // ... rest of component
};
```

### Universal Links (iOS) / App Links (Android)

For production, you'll want to set up Universal Links (iOS) or App Links (Android) so links work from web browsers.

#### Step 1: Update app.json

```json
{
  "expo": {
    "scheme": "myexpoapp",
    "ios": {
      "associatedDomains": ["applinks:yourapp.com"]
    },
    "android": {
      "intentFilters": [
        {
          "action": "VIEW",
          "autoVerify": true,
          "data": [
            {
              "scheme": "https",
              "host": "yourapp.com"
            }
          ],
          "category": ["BROWSABLE", "DEFAULT"]
        }
      ]
    }
  }
}
```

#### Step 2: Host Apple App Site Association (AASA) File

Create `https://yourapp.com/.well-known/apple-app-site-association`:

```json
{
  "applinks": {
    "apps": [],
    "details": [
      {
        "appID": "TEAM_ID.com.pranjai.MyExpoApp",
        "paths": ["*"]
      }
    ]
  }
}
```

#### Step 3: Host Android Asset Links File

Create `https://yourapp.com/.well-known/assetlinks.json`:

```json
[{
  "relation": ["delegate_permission/common.handle_all_urls"],
  "target": {
    "namespace": "android_app",
    "package_name": "com.pranjai.MyExpoApp",
    "sha256_cert_fingerprints": ["YOUR_SHA256_FINGERPRINT"]
  }
}]
```

---

## 🔍 Troubleshooting

### Issue: Deep link doesn't open the app

**Solutions:**
1. Make sure the URL scheme matches exactly: `myexpoapp://`
2. Rebuild the app after changing `app.json`:
   ```bash
   npx expo prebuild --clean
   npx expo run:ios
   # or
   npx expo run:android
   ```
3. Check that the app is installed on the device

### Issue: App opens but doesn't navigate to the correct screen

**Solutions:**
1. Verify the route path matches your file structure
2. Check console logs for parsing errors
3. Ensure Expo Router is handling the route correctly

### Issue: Query parameters not being received

**Solutions:**
1. URL encode special characters
2. Use `useLocalSearchParams()` hook to read parameters
3. Check that parameters are in the correct format

### Issue: Deep link works in development but not in production

**Solutions:**
1. Ensure `app.json` scheme is correctly configured
2. For Universal Links, verify AASA file is accessible
3. For App Links, verify assetlinks.json is accessible
4. Rebuild the production app

---

## 📝 Example: Complete Deep Link Flow

### 1. User A shares their profile:

```typescript
// In Profile.tsx
const handleShareProfile = async () => {
  const deepLinkUrl = Linking.createURL('/(drawer)/(tabs)/Profile', {
    scheme: 'myexpoapp',
    queryParams: {
      userId: 'user123',
    },
  });
  
  await Share.share({
    message: `Check out my profile! ${deepLinkUrl}`,
  });
};
```

### 2. User B receives the link:

- Link: `myexpoapp:///(drawer)/(tabs)/Profile?userId=user123`

### 3. User B clicks the link:

- App opens (or comes to foreground)
- Navigates to Profile screen
- Can access `userId` via `useLocalSearchParams()`

---

## 🎓 Additional Resources

- [Expo Linking Documentation](https://docs.expo.dev/versions/latest/sdk/linking/)
- [Expo Router Deep Linking](https://docs.expo.dev/router/introduction/#linking)
- [Apple Universal Links](https://developer.apple.com/documentation/xcode/supporting-universal-links-in-your-app)
- [Android App Links](https://developer.android.com/training/app-links)

---

## ✅ Checklist

- [x] URL scheme configured in `app.json`
- [x] Deep link handler added to `_layout.tsx`
- [x] Profile screen can generate deep links
- [x] Share functionality implemented
- [ ] Tested on iOS device/simulator
- [ ] Tested on Android device/emulator
- [ ] Universal Links configured (optional, for production)
- [ ] App Links configured (optional, for production)

---

**Need Help?** Check the console logs when testing deep links - they will show the received URL and parsed parameters.

