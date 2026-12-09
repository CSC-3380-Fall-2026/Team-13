# [POPMAP] : [Team 13]
# Members
Project Manager: Jewel Akhabue (Jakhabue1)\
Communications Lead: [David Eugene] ([DEugene09])\
Git Master: Destiny Rotich (destiny-rotich)\
Design Lead: Nicole Dixon (NDixon20)\  
Quality Assurance Tester: Jadon Joseph (Thundurclp)\ 
# About Our Software

PopMap is an interactive mapping application that can be used for discovering small local businesses, pop-up events, and services catered to you. 

Many vendors and small businesses lack a proper place to list their services, and most have a hard time being overshadowed by larger businesses, which makes it hard for them to be discovered. This forces potential customers to only hear about them from social media stories or word-of-mouth. PopMap solves this issue by centering what's happening near you and turning it into a real-time map interface. Users can filter through categories such as art, clothing, food, hair, etc., just by clicking the map pins and seeing where it's located, the description, and their ratings. They'll even be able to save it to a personal list that they'll be able to view later using our favorites feature. Behind the scenes, we're using React and TypeScript for the frontend, and Node.js for the backend, and using H2 backend for the database to keep user and vendor data saved. 
Key Features {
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
Frontend Dependencies:\
    @expo/vector-icons: "^15.0.2",\
    @react-native/jest-preset: "^0.88.0",\
    @react-navigation/native": "^7.5.1",\
    @types/jest: "^30.0.0",\
    expo: "~58.0.19",\
    expo-font: "~58.0.10",\
    expo-location: "~57.0.22",\
    expo-status-bar: "~58.0.4",\
    jest: "~30.5.2",\
    jest-expo: "~58.0.12",\
    react: "^19.3.0",\
    react-dom: "19.3.0",\
    react-native: "^0.88.0",\
    react-native-maps: "1.29.11",\
    react-native-safe-area-context: "~5.11.1",\
    react-native-web: "^0.21.4"\
  devDependencies: \
    @expo/ngrok: "^4.1.0",\
    @testing-library/react-native: "^14.1.0",\
    @types/react: "~19.3.0",\
    typescript: "~6.0.3"\
Backend Dependencies:\
	`org.springframework.boot:spring-boot-starter-data-jpa` (managed by Spring Boot `4.1.1`)\
	`com.h2database:h2` (runtime scope, managed by Spring Boot `4.1.1`)\
	`org.springframework.boot:spring-boot-starter-validation` (managed by Spring Boot `4.1.1`)\
	`org.springframework.security:spring-security-crypto` (managed by Spring Boot `4.1.1`)\
	`org.springframework.boot:spring-boot-starter-webmvc` (managed by Spring Boot `4.1.1`)\
	`org.springframework.boot:spring-boot-devtools` (runtime scope, optional, managed by Spring Boot `4.1.1`)\
	`org.springframework.boot:spring-boot-starter-webmvc-test` (test scope, managed by Spring Boot `4.1.1`)\
### Downloading Dependencies
Describe where to download the dependencies here. Some will likely require a web download. Provide links here. For IDE extensions, make sure your project works with the free version of them, and detail which IDE(s) these are available in.

Java JDK 21 (https://www.oracle.com/java/technologies/downloads/#java21) — required because pom.xml sets <java.version>21</java.version>.\
Node.js (from (https://nodejs.org/) — includes npm to install and run the Expo / React Native frontend.\
Expo Go on a phone (or an Android/iOS emulator) to view the React Native app.


## Commands
Describe how the commands and process to launch the project on the main branch in such a way that anyone working on the project knows how to check the affects of any code they add.

```sh
Example terminal command syntax
```

It is very common in these sections to see code in peculiar boxes to help them stand out. Check the markdown section of the Project Specifications to see how to add more / customize these.

```python
def code_highlight_example(m: int, m: float, s: str) -> str:
	return s + str(n*m)
```

```java
public static void main(String[] args){
	System.out.println("Hello, World!");
}
```

```c#
static void Main(){
	Console.WriteLine("Hello, World!");
}
```
