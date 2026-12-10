# [POPMAP] : [Team 13]
# Members
**Project Manager:** Jewel Akhabue (`Jakhabue1`)\
**Communications Lead:** [David Eugene] (`DEugene09`)\
**Git Master:** Destiny Rotich (`destiny-rotich`)\
**Design Lead:** Nicole Dixon (`NDixon20`)\  
**Quality Assurance Tester:** Jadon Joseph (`Thundurclp`)\ 

---

# About Our Software

**PopMap** is an interactive mapping application that can be used for discovering small local businesses, pop-up events, and services catered to you. 

Many vendors and small businesses lack a proper place to list their services, and most have a hard time being overshadowed by larger businesses, which makes it hard for them to be discovered. This forces potential customers to only hear about them from social media stories or word-of-mouth. PopMap solves this issue by centering what's happening near you and turning it into a real-time map interface. Users can filter through categories such as art, clothing, food, hair, etc., just by clicking the map pins and seeing where it's located, the description, and their ratings. They'll even be able to save it to a personal list that they'll be able to view later using our favorites feature. Behind the scenes, we're using **React-Native** and **TypeScript** for the frontend, and **Java Spring Boot** for the backend, and using **H2** for the database to keep user and vendor data saved.\

**Key Features:**\
{
User/Vendor Profiles;
Interactive Map/Filtering;
Events/Pop-up Vendor Tracking;
}
## Platforms Tested on
- Android
- iOS
# Important Links
Kanban Board: https://github.com/orgs/CSC-3380-Fall-2026/projects/13 \
Designs: [link]\
Styles Guide(s): [link]

# How to Run Dev and Test Environment

## Dependencies
#### Frontend Dependencies (`package.json`):
    @expo/vector-icons: "^15.0.2",
    @react-native/jest-preset: "^0.88.0",
    @react-navigation/native": "^7.5.1",
    @types/jest: "^30.0.0",
    expo: "~58.0.19",
    expo-font: "~58.0.10",
    expo-location: "~57.0.22",
    expo-status-bar: "~58.0.4",
    jest: "~30.5.2",
    jest-expo: "~58.0.12",
    react: "^19.3.0",
    react-dom: "19.3.0",
    react-native: "^0.88.0",
    react-native-maps: "1.29.11",
    react-native-safe-area-context: "~5.11.1",
    react-native-web: "^0.21.4"
#### Frontend `devDependencies` (`package.json`): 
    @expo/ngrok: "^4.1.0",
    @testing-library/react-native: "^14.1.0",
    @types/react: "~19.3.0",
    typescript: "~6.0.3"
#### Backend Dependencies (`pom.xml` — Spring Boot `4.1.1`, Java `21`):
	`org.springframework.boot:spring-boot-starter-data-jpa`
	`com.h2database:h2`
	`org.springframework.boot:spring-boot-starter-validation`
	`org.springframework.security:spring-security-crypto`
	`org.springframework.boot:spring-boot-starter-webmvc'
	`org.springframework.boot:spring-boot-devtools`
	`org.springframework.boot:spring-boot-starter-webmvc-test`

	
### Downloading Dependencies

#### Base Software (Web Downloads)
* **Git:** https://git-scm.com/downloads — required to clone the repository and manage branches.
  
	Step 1: Download the installer for your operating system, and run it using the default options.\
	Step 2: Open a new terminal (Command Prompt, PowerShell, or Terminal) and set your identity if this is a fresh machine:\
git config --global user.name "Your Name"\
git config --global user.email "your.email@example.com"\
	Step 3: Verify the installation:\
git --version
  
* **Java JDK 21:** https://www.oracle.com/java/technologies/downloads/#java21 (or **Eclipse Temurin JDK 21** from https://adoptium.net/temurin/releases/?version=21) — required because `pom.xml` sets `<java.version>21</java.version>`.

  Step 1: Go to [https://adoptium.net/temurin/releases/?version=21](https://adoptium.net/temurin/releases/?version=21) (or [https://www.oracle.com/java/technologies/downloads/#java21](https://www.oracle.com/java/technologies/downloads/#java21)), choose 21 for your OS (x64 or aarch64), and run the installer.\
  Step 2: Open a new terminal window and verify the active version:\
  java -version
* **Node.js (LTS):** https://nodejs.org/ — includes `npm` to install and run the Expo / React Native frontend.
  
  Step 1: Go to [https://nodejs.org/](https://nodejs.org/), download the installer for your OS, and run it with default options so both node and npm are installed and added to your PATH.
  Step 2: Open a new terminal window and verify both tools:\
  node -v\
  nom -v
* **Expo Go:** Download from the Google Play Store (Android) or Apple App Store (iOS) on a physical device, or use an Android/iOS emulator.
  
  Step 1: Open the Google Play Store or Apple App Store on your phone, install Expo Go, and connect the phone to the same Wi-Fi network as your computer.

#### IDEs & Free Extensions
* **Visual Studio Code** (free): https://code.visualstudio.com/

#### Project Package Downloads (via Terminal)
Clone the repository and switch to `main` first:

git clone <[REPOSITORY_URL]>>>(https://github.com/CSC-3380-Fall-2026/Team-13)>

cd Team-13\
git checkout main\
git pull origin main
  
## Commands

### Requirements

- Node.js and npm
- Expo Go installed on a phone
- Java 21 to run the backend locally

Run the following commands from the repository's root folder (`Team-13`), unless otherwise indicated.

### Start the mobile app

Install the frontend dependencies:

```powershell
cd frontend
npm.cmd install
```

Start the Expo development server:

```powershell
npx.cmd expo start --tunnel
```

Keep the terminal running. Scan the QR code with your phone and open the project in Expo Go.

For a connection over the same local network, use:

```powershell
npx.cmd expo start --lan
```

When using LAN mode, connect your phone and computer to the same Wi-Fi network.

### Backend connection

The frontend API URL is configured in `frontend/src/api.ts`.

To use the hosted backend, set:

```typescript
export const API_BASE_URL = "https://team-13-qy4v.onrender.com";
```

The hosted backend does not require a local backend process.

### Run the backend locally

Open a separate terminal at the repository root:

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

Keep this terminal running. The local backend uses port `8080`.

To check the businesses endpoint from your computer:

```powershell
curl.exe -i http://localhost:8080/businesses
```

To connect Expo Go on a physical phone to this local backend, find your computer's Wi-Fi IPv4 address:

```powershell
ipconfig
```

Update `frontend/src/api.ts` using that address and port `8080`:

```typescript
export const API_BASE_URL = "http://YOUR_COMPUTER_IPV4_ADDRESS:8080";
```

Connect both devices to the same Wi-Fi network and allow the backend through Windows Firewall if prompted. On a phone, `localhost` refers to the phone itself.

Expo's tunnel shares the frontend development server; it does not expose the local backend.

### Check changes

From the `frontend` folder, check TypeScript:

```powershell
npx.cmd tsc --noEmit
```

From the `backend` folder, run backend tests:

```powershell
.\mvnw.cmd test
```

Save all edited files before checking or testing. Use Expo Go to verify the affected screens and interactions.

### Stop a server

Press `Ctrl+C` in the terminal running that server.

These examples use Windows PowerShell. On macOS or Linux, use `npm` and `npx` without `.cmd`, and use `./mvnw` instead of `.\mvnw.cmd`.
