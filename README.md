# PopMap : Team 13
# Members
Project Manager: Jadon Joseph (Thundurclp)\
Communications Lead: Nicole Dixon (NDixon20)\
Git Master: Destiny Rotich (destiny-rotich)\
Design Lead: Jewel Akhabue (Jakhabue1)\
Quality Assurance Tester: David Eugene (DEugene09)


# About Our Software

**PopMap** is an interactive mobile mapping application designed to help users discover, explore, and support small local businesses, pop-up events, and community services around them.

Many small businesses and local vendors struggle to stand out against larger companies, leaving potential customers to rely on word-of-mouth or scattered social media posts. PopMap solves this by bringing local businesses and pop-up events together into a single real-time map interface. Users can search and filter by category (such as food, art, clothing, and services), inspect business details and reviews, save favorite spots, and submit new local businesses directly through the app. Behind the scenes, PopMap is built with **React Native, TypeScript, and Expo** for the frontend, a **Java Spring Boot** backend hosted on Render, and **PostgreSQL** for persistent data storage.

### Key Features
- **User & Vendor Profiles:** Account registration, login, profile management, and personalized lists of saved favorite businesses.
- **Interactive Map & Filtering:** Real-time map pins with category filtering, search, business details, hours, ratings, and walking/driving distance estimates.
- **Events & Pop-Up Tracking:** Dedicated events view and calendar showcasing upcoming local pop-ups with locations, descriptions, and categories.
- **Community Submissions & Reviews:** Ability for users to submit new local businesses to the app and leave or manage reviews.
## Platforms Tested on
- Android
- iOS
# Important Links
Kanban Board: [https://github.com/orgs/CSC-3380-Fall-2026/projects/13](https://github.com/orgs/CSC-3380-Fall-2026/projects/13)

Figma:

[https://www.figma.com/make/1h0ggELbAYjUqStCEHY1gd/Low-Fidelity-Mobile-Wireframe?t=WxKR1cSgA83g3UBi-1](https://www.figma.com/make/1h0ggELbAYjUqStCEHY1gd/Low-Fidelity-Mobile-Wireframe?t=WxKR1cSgA83g3UBi-1)

[https://www.figma.com/make/Jb6ownhhwpdM0Szku2wRaF/Low-fidelity-mobile-wireframe?t=WxKR1cSgA83g3UBi-0](https://www.figma.com/make/Jb6ownhhwpdM0Szku2wRaF/Low-fidelity-mobile-wireframe?t=WxKR1cSgA83g3UBi-0)

[https://www.figma.com/make/xkk4BysESObspSKDNwgqkD/Mobile-Favorites-Screen-Design?t=WxKR1cSgA83g3UBi-1](https://www.figma.com/make/xkk4BysESObspSKDNwgqkD/Mobile-Favorites-Screen-Design?t=WxKR1cSgA83g3UBi-1)

[https://www.figma.com/make/c2ft2YtQ6xLR87KZXYgEc3/Modern-Mobile-Profile-Screen?t=WxKR1cSgA83g3UBi-1](https://www.figma.com/make/c2ft2YtQ6xLR87KZXYgEc3/Modern-Mobile-Profile-Screen?t=WxKR1cSgA83g3UBi-1)

[https://www.figma.com/make/rAIMfpwWaRmzKz5wvo0Ago/Design-Ratings-and-Reviews-Screen?t=WxKR1cSgA83g3UBi-1](https://www.figma.com/make/rAIMfpwWaRmzKz5wvo0Ago/Design-Ratings-and-Reviews-Screen?t=WxKR1cSgA83g3UBi-1)

[https://www.figma.com/design/hrZ9vZPhAnz9SEbUfsziWm/Event-Screen-Designs?node-id=0-1&t=Bzl1bObilfoaqciq-1](https://www.figma.com/design/hrZ9vZPhAnz9SEbUfsziWm/Event-Screen-Designs?node-id=0-1&t=Bzl1bObilfoaqciq-1)

Style Guide(s):

[Google Style Guides](https://google.github.io/styleguide/)

[Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html)

[Google Java Style Guide](https://google.github.io/styleguide/javaguide.html)


## Dependencies
### Required Software
- **Git:** v2.30+
- **Node.js:** v18.x or v20.x LTS (includes **npm** v9+)
- **Expo Go (Mobile App):** Compatible with **Expo SDK 58** (Android & iOS)
- **Visual Studio Code (Optional IDE):** Free version

### Frontend Dependencies (`frontend/package.json`)
Installed automatically when running `npm ci` inside `frontend/`:
- `expo`: `~58.1.1`
- `react`: `^19.3.0`
- `react-dom`: `19.3.0`
- `react-native`: `0.88.1`
- `react-native-web`: `^0.21.4`
- `react-native-maps`: `1.29.11`
- `react-native-safe-area-context`: `~5.11.1`
- `@react-navigation/native`: `^7.5.1`
- `@expo/vector-icons`: `^15.0.2`
- `expo-font`: `~58.0.10`
- `expo-location`: `~58.0.24`
- `expo-status-bar`: `~58.0.5`
- `jest`: `~30.5.2`
- `jest-expo`: `~58.0.16`
- `@react-native/jest-preset`: `^0.88.0`
- `@types/jest`: `^30.0.0`

### Frontend Dev Dependencies
- `typescript`: `~6.0.3`
- `@types/react`: `~19.3.0`
- `@expo/ngrok`: `^4.1.0`
- `@testing-library/react-native`: `^14.1.0`

*(Note: The Java Spring Boot backend is hosted remotely on Render, so Java, Maven, and PostgreSQL do not need to be installed locally to run PopMap.)*
### Downloading Dependencies
1. **Git**
   - Download the installer for Windows, macOS, or Linux at [https://git-scm.com/downloads](https://git-scm.com/downloads).
   - Verify installation in a terminal with `git --version`.

2. **Node.js & npm**
   - Download the **LTS** version at [https://nodejs.org/](https://nodejs.org/).
   - `npm` is bundled automatically with Node.js. Verify both with `node -v` and `npm -v`.

3. **Expo Go (Mobile Device)**
   - **Android:** Download free from the [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent) or [https://expo.dev/go](https://expo.dev/go).
   - **iOS:** Download free from the [Apple App Store](https://apps.apple.com/app/expo-go/id982107779).

4. **Visual Studio Code & Free Extensions *(Optional)***
   - Download the free version of VS Code at [https://code.visualstudio.com/](https://code.visualstudio.com/).
   - Recommended free extensions (available in the VS Code Extensions Marketplace):
     - **ES7+ React/Redux/React-Native snippets** (free)
     - **Prettier - Code formatter** (free)
## Commands
## How to Run PopMap

The following instructions provide a step-by-step guide for running
PopMap on an Android or iOS mobile device. No previous experience
with PopMap, React Native, or Expo is required.

Before proceeding, ensure that all required software listed in
the Dependencies section has been installed.

### Step 1: Open a Terminal

A terminal is where you will enter the commands necessary to
download and launch PopMap.

Depending on your computer's operating system, open one of
the following:

- Windows: Command Prompt or PowerShell.
- macOS: Terminal.
- Linux: Your preferred terminal application.

If using Visual Studio Code, select Terminal from the top
menu and click New Terminal.

Enter each command individually and press Enter. Allow each
command to finish before proceeding to the next one.

### Step 2: Clone the Repository

Cloning the repository downloads a copy of PopMap's source
code onto your computer.

Navigate to the location where you would like to store the
project and enter the following command:

```bash
git clone https://github.com/CSC-3380-Fall-2026/Team-13.git
```

If prompted to authenticate with GitHub, sign in using an
account that has access to the class repository.

Once the download is complete, a folder named Team-13 will
be created on your computer.

Enter the project folder using:

```bash
cd Team-13
```

If you have already cloned the repository, skip the cloning
command and navigate directly to your existing Team-13 folder.

### Step 3: Switch to the Main Branch

The main branch contains the final version of PopMap intended
for use and evaluation.

To ensure that you are accessing the correct version of the
application, enter:

```bash
git checkout main
```

Next, retrieve the latest version of the main branch:

```bash
git pull origin main
```

This ensures that your local copy contains the latest
available features and improvements.

### Step 4: Navigate to the Frontend Directory

The PopMap repository contains separate directories for
the frontend and backend.

The frontend directory contains the mobile application
that will be launched through Expo Go.

From the Team-13 directory, enter:

```bash
cd frontend
```

Your terminal should now be located inside:

```text
Team-13/frontend
```

All remaining installation and launch commands must be
executed from this directory.

### Step 5: Install the Project Dependencies

Before launching PopMap for the first time, enter:

```bash
npm ci
```

This command automatically installs the packages required
to run PopMap using the dependency versions recorded in
the project's package-lock.json file.

The installation process may take several minutes depending
on your computer and internet connection.

Wait until the installation finishes and the terminal
returns to its normal command prompt before continuing.

There is no need to install each project dependency
individually.

### Step 6: Backend Connection

PopMap uses a remotely hosted Java Spring Boot backend
through Render.

The backend is available at:

https://team-13-qy4v.onrender.com

The application is already configured to communicate
with this backend automatically.

You do not need to open a separate terminal, start a
local backend server, configure a database, or modify
any source code.

An active internet connection is required for the
application to communicate with the hosted backend.

If the backend has been inactive, the initial login,
registration, or data request may take longer than usual
while the server becomes active.

### Step 7: Start the Application

#### Expo Account Authentication

Before launching PopMap, users may need to sign in to an Expo
account to establish a secure tunnel connection.

If you do not already have an Expo account, create a free
account at https://expo.dev/signup.

Ensure that your terminal is inside the frontend directory,
then enter the following command:

```bash
npx expo login
```

Follow the authentication prompts displayed in the terminal
or web browser and sign in using your Expo account credentials.

Once authentication is complete, return to the terminal
and proceed with launching PopMap.

If you are already signed into Expo, you may skip this step.

While remaining inside the frontend directory, enter:

```bash
npx expo start --go --tunnel --clear --no-dev --minify
```

This is the recommended launch command for both Android
and iOS devices.

The command starts the Expo server, prepares the
application, and creates a network tunnel that allows
your mobile device to connect to PopMap.

The tunnel allows the computer and mobile device to
connect without requiring both devices to be on the
same Wi-Fi network.

If prompted to install an additional package required
for tunneling, enter:

```text
y
```

Then press Enter.

Wait for the server to finish starting. Once ready,
the terminal will display a QR code and a Metro
connection URL.

Keep the terminal open while using PopMap. Do not
close the terminal or stop the Expo server while
the application is running.

### Step 8: Open PopMap on Your Mobile Device

Follow the instructions below that correspond to your
mobile device.

#### Android Instructions

1. Ensure that Expo Go is installed on your Android device.
2. Ensure that your device has an active internet connection.
3. Open the Expo Go application.
4. Locate and select the QR code scanning option.
5. Allow Expo Go to access your camera if prompted.
6. Point your camera at the QR code displayed in the
   computer's terminal.
7. Wait for Expo Go to download and initialize PopMap.
8. The PopMap welcome screen should appear once the
   application finishes loading.

If you are unable to scan the QR code, copy the Metro
connection URL displayed in the terminal and enter it
manually into Expo Go if that option is available.

Use the Metro connection URL, typically beginning with
exp:// or exps://, rather than the web preview URL.

Android Studio, USB debugging, and Android Developer
Options are not required.

#### iOS Instructions

1. Ensure that Expo Go is installed on your iPhone.
2. Ensure that your device has an active internet connection.
3. Open the iPhone's Camera application.
4. Point the camera at the QR code displayed in the
   computer's terminal.
5. Select the notification that appears on your screen.
6. Allow the project to open in Expo Go.
7. Wait for Expo Go to download and initialize PopMap.
8. The PopMap welcome screen should appear once the
   application finishes loading.

Xcode and an iOS simulator are not required when using
a compatible physical iOS device.

### Step 9: Access PopMap

Once the application finishes loading, the PopMap
welcome screen will display two options:

- Log In
- Sign Up

If you are using PopMap for the first time, select
Sign Up and complete the requested registration
information.

If you already have an account, select Log In and
enter your existing credentials.

After successfully accessing your account, you can
begin using PopMap's available features.

### Step 10: Enable Location Permissions

PopMap uses your mobile device's location to provide
location-based features, including walking and driving
distances to events.

When prompted to grant location access, select
Allow While Using the App or the equivalent option
on your device.

For location-dependent features to operate, both
your device's location services and Expo Go's
individual location permissions must be enabled.

#### Android Location Settings

If location access is unavailable or was previously
denied:

1. Open your Android device's Settings application.
2. Select Apps.
3. Locate and select Expo Go.
4. Select Permissions.
5. Select Location.
6. Choose Allow only while using the app.
7. Enable Use precise location if available.
8. Return to your device's main Settings menu.
9. Navigate to Location.
10. Ensure that device location services are enabled.
11. Return to PopMap.

The exact location of these settings may vary
depending on your Android device manufacturer.

#### iOS Location Settings

If location access is unavailable or was previously
denied:

1. Open your iPhone's Settings application.
2. Select Privacy & Security.
3. Select Location Services.
4. Ensure that Location Services is enabled.
5. Locate and select Expo Go.
6. Select While Using the App.
7. Enable Precise Location if available.
8. Return to PopMap.

Once location permissions have been granted, you
can access the application's location-based features.

## Troubleshooting Common Launch Issues

### Failed to Download Remote Update

If Expo Go displays a message stating that it failed
to download the remote update:

1. Return to the terminal where Expo is running.
2. Press Ctrl + C to stop the server.
3. Close Expo Go on your mobile device.
4. Restart the server using:

```bash
npx expo start --go --tunnel --clear --no-dev --minify
```

5. Wait for the new QR code to appear.
6. Reopen Expo Go and scan the new QR code.

Ensure that both your computer and mobile device
have an active internet connection.

Do not reuse a connection URL from a previous
Expo session.

### Application Takes a Long Time to Load

The first launch may take longer because Expo
must prepare and transfer the application to
your mobile device.

Keep the terminal and Expo Go open while the
application loads.

The remotely hosted backend may also require
additional startup time following periods of
inactivity.

### Walking and Driving Distances Are Unavailable

If the map and event details are visible but
walking and driving distances are unavailable:

1. Ensure your device's location services are enabled.
2. Ensure Expo Go has permission to access your location.
3. Enable precise location if available.
4. Ensure your device has an active internet connection.
5. Return to PopMap and select the event marker again.

Travel distance calculations require access to
the device's location and an external routing service.

### Terminal Cannot Find package.json

This error typically occurs when an installation
or launch command is executed from the wrong directory.

Ensure that your terminal is inside the frontend
directory.

From the Team-13 directory, enter:

```bash
cd frontend
```

Then repeat the installation or launch command.

### Expo Go Reports an Incompatible SDK Version

PopMap uses Expo SDK 58.

Ensure that your installed version of Expo Go
supports this SDK.

Compatible versions and installation information
can be found at:

https://expo.dev/go

On physical iOS devices, compatibility depends on
the Expo Go version available through the App Store.

Do not modify the project's source code or upgrade
its dependencies to resolve this issue.

### Unable to Establish a Tunnel Connection

If Expo is unable to establish a tunnel connection,
connect your computer and mobile device to the
same Wi-Fi network.

Stop the existing server by pressing Ctrl + C.

Then enter:

```bash
npx expo start --go --lan --clear --no-dev --minify
```

Wait for the new QR code and scan it using your
mobile device.

This alternative may not work on networks that
restrict communication between connected devices.

## Stopping PopMap

When you are finished using PopMap, return to
the terminal where the Expo server is running.

Press:

```text
Ctrl + C
```

This stops the Expo server.

You may then close Expo Go on your mobile device.

## Running PopMap Again

After completing the initial installation, you
do not need to clone the repository every time
you want to use PopMap.

Open a terminal and navigate to your existing
Team-13 project folder.

Enter:

```bash
cd frontend
npx expo start --go --tunnel --clear --no-dev --minify
```

Wait for the QR code to appear and scan it using
your mobile device.

## Quick Start Reference

For users who have already installed the required
software, the complete initial setup and launch
process is summarized below:

```bash
git clone https://github.com/CSC-3380-Fall-2026/Team-13.git
cd Team-13
git checkout main
git pull origin main
cd frontend
npm ci
npx expo login
npx expo start --go --tunnel --clear --no-dev --minify
```

Once the QR code appears, open PopMap through
Expo Go, create an account or log in, and grant
location permissions when prompted.

PopMap is now ready to use.
