# Insta Reels Counter (Chrome Extension)

A productivity-focused Chrome Extension that helps users track and limit their daily Instagram Reels consumption.  
Built using **React**, **Vite**, and **CRXJS**, the extension monitors reel activity in real time and automatically blocks access once the user-defined limit is reached.

---

## 🚀 Features

- **Real-Time Reel Counter**  
  Tracks how many reels the user watches each day.

- **Daily Limit Enforcement**  
  Users can set a maximum number of reels per day.

- **Automatic Blocking Page**  
  When the limit is reached, the extension redirects the user to a custom `block.html` page.

- **Persistent Storage**  
  Utilizes Chrome Storage API to store daily counts and user preferences.

- **Background Automations**  
  Background service worker resets counters daily using the Chrome Alarms API.

- **Lightweight React Popup UI**  
  Clean and responsive TailwindCSS design.

- **MV3 Compliant**  
  Built with Manifest V3, content scripts, and service workers.

---

## 🛠️ Tech Stack

- **React + JavaScript (ES2023)**
- **Vite + CRXJS**
- **TailwindCSS**
- **Chrome Extensions API (MV3)**
  - Storage API
  - Alarms API
  - Runtime Messaging
  - Content Scripts
  - Background Service Workers

---

## 📁 Project Structure
