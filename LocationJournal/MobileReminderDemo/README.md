# Smart Reminder App

## Project Overview

The Smart Reminder App is a React Native application built with Expo and TypeScript. It allows users to enter a custom reminder message and schedule a local notification.

The purpose of this project is to practice mobile notifications, permissions, error handling, and testing.

## Features

- Simple mobile-friendly interface.
- Custom reminder messages.
- Schedule reminders after 5 seconds or 30 seconds.
- Request notification permission.
- Handle denied notification permissions.
- Display success and error messages.
- Support Android notification channels.

## Technologies Used

- React Native
- Expo SDK 58
- TypeScript
- Expo Notifications
- Android Emulator (Pixel 8)

## Installation and Setup

1. Clone the repository.
2. Open the project folder:

   `cd LocationJournal/MobileReminderDemo`

3. Install dependencies:

   `npm install`

4. Start the Expo development server:

   `npx expo start`

5. Press `a` to open the app on an Android emulator.

## How to Use

1. Open the Smart Reminder app.
2. Enter a custom reminder message.
3. Choose either the 5-second or 30-second button.
4. Allow notification permission when requested.
5. Wait for the scheduled notification.

If permission is denied, the app displays an explanation.

## Testing Log

| Test | Description | Expected Result | Status |
|---|---|---|---|
| 1 | Enter a message and select 5 seconds. | Notification displays the custom message. | Pending verification |
| 2 | Enter a message and select 30 seconds. | Notification displays the custom message. | Pending verification |
| 3 | Leave the message empty and select a button. | App asks the user to enter a message. | Pending verification |
| 4 | Deny notification permission. | App explains that permission is needed without crashing. | Pending verification |
| 5 | Schedule a reminder and put the app in the background. | Notification appears while the app is in the background. | Pending verification |

## Notifications and Background Behavior

This project uses local notifications through Expo Notifications. Local notifications are scheduled on the device and do not require a remote notification server.

The app requests permission before scheduling reminders. Notification behavior can depend on device settings and Android restrictions.

## Limitations

- The app currently provides two fixed reminder times: 5 and 30 seconds.
- Notifications require user permission.
- Background behavior can vary depending on Android settings and battery restrictions.
- The app has not been published to an app store.

## Future Improvements

- Add custom reminder times.
- Save reminders for later.
- Add recurring reminders.
- Allow users to cancel scheduled reminders.

## Author

Software Engineering Student  
CMPS460 - Mobile Application Development  
Week 12 Project
