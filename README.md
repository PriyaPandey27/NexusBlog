# 🌌 NexusBlog | The Next-Generation AI Blogging Platform

![MERN Stack](https://img.shields.io/badge/MERN_Stack-blue?style=for-the-badge&logo=mongodb) 
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white) 
![Google Gemini AI](https://img.shields.io/badge/Google_Gemini-8E75B2?style=for-the-badge&logo=google&logoColor=white)
![NodeJS](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

Welcome to **NexusBlog**—a highly polished, feature-rich blogging ecosystem designed for modern creators. Built on the robust **MERN stack** (MongoDB, Express.js, React.js, Node.js), this platform ascends beyond standard blogging by seamlessly integrating cutting-edge **Google Gemini AI** to effortlessly generate engaging content, alongside **ImageKit** for delivering lightning-fast, optimized media.

Draped in a stunning, custom **Midnight Neon** dark theme, NexusBlog offers a premium reading, writing, and administration experience right out of the box.

---

## ✨ Standout Features

* 🤖 **AI-Powered Authorship**: Defeat writer's block forever. The integrated **Google Gemini API** instantly drafts, expands, or rewrites your blog content entirely inside the platform.
* 🌃 **Midnight Neon Aesthetic**: A meticulously crafted cohesive dark mode UI built natively with **Tailwind CSS**, featuring deep black backgrounds and vibrant neon cyan accents for a sleek, developer-friendly vibe.
* 🖼️ **Blazing Fast Media**: Zero image lag. **ImageKit API** handles all image uploading, compression, and delivery so your blogs load instantly on any device.
* 🛡️ **Secure Admin Portal**: A strictly protected, intuitive dashboard exclusively for trusted administrators to craft new posts, manage existing blogs, and securely moderate community comments.
* 📱 **Flawlessly Responsive**: From ultra-wide desktop monitors to the smallest smartphones, the entire layout adapts instantly for a perfect user experience without sacrificing styling.
* 🔐 **Enterprise-Grade Security**: Features strict separation of concerns, JWT authentication, and secure environment variable architecture to keep all database and AI API keys absolutely hidden and safe.

---

## 📸 Sneak Peek

*(A live look)*
<img width="1832" height="882" alt="Screenshot 2026-03-19 222042" src="https://github.com/user-attachments/assets/943e6a1a-575f-47b0-93da-2315a809b800" />
<img width="835" height="857" alt="Screenshot 2026-03-19 222055" src="https://github.com/user-attachments/assets/eadc0ff4-ad1c-4fa5-81bd-07510fdc4f49" />
<img width="1835" height="869" alt="Screenshot 2026-03-19 223609" src="https://github.com/user-attachments/assets/9df6a754-33a3-4770-887b-c6e5422ec832" />
<img width="1834" height="935" alt="Screenshot 2026-03-19 223624" src="https://github.com/user-attachments/assets/7ab8ff58-1311-4ff5-8839-1112c0816c22" />


---

## 🛠️ The Technology Arsenal

### **Frontend Architecture:**
* **React.js & Vite**: For lightning-fast rendering and instantaneous hot-module replacement during development.
* **Tailwind CSS**: Utility-first CSS framework driving the entire custom design system.
* **React Router DOM**: For seamless, single-page application navigation.

### **Backend Infrastructure:**
* **Node.js & Express.js**: Providing a highly scalable, non-blocking REST API structure.
* **MongoDB & Mongoose**: Flexible NoSQL database schema optimized for managing users, blogs, and rapid comment retrieval.

### **External Microservices:**
* **Google Gemini API**: Native AI semantic text generation and structural output.
* **ImageKit API**: Cloud image storage and global CDN delivery network.

---

## 📂 Project Architecture
The workspace is fundamentally separated into standard client and server environments.
```text
📦 NexusBlog
 ┣ 📂 client/          # React frontend, UI components, pages, and assets
 ┗ 📂 server/          # Node.js/Express backend APIs, Models, Controllers, Server logic
```

---

## ⚙️ Environment Variables Setup

Before running the application locally, you must securely configure your environment variables. Both the `client` and `server` directories contain a handy `.env.example` file to guide you.

### Server Configuration (`/server/.env`)
Create a new file named `.env` in the `/server` directory and paste your API keys:
```env
JWT_SECRET="your_jwt_secret_here"
ADMIN_EMAIL="admin_email_here"
ADMIN_PASSWORD="admin_password_here"

MONGODB_URI="your_mongodb_connection_string_here"

IMAGEKIT_PUBLIC_KEY="your_imagekit_public_key_here"
IMAGEKIT_PRIVATE_KEY="your_imagekit_private_key_here"
IMAGEKIT_URL_ENDPOINT="your_imagekit_url_endpoint_here"

GEMINI_API_KEY="your_gemini_api_key_here"
```

### Client Configuration (`/client/.env`)
Create a new file named `.env` in the `/client` directory and configure the backend URL:
```env
VITE_BASE_URL=http://localhost:3000
```

---

## 💻 Running Locally

Follow these steps to deploy the project locally on your machine.

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd <repository-name>
   ```

2. **Install Server Dependencies:**
   ```bash
   cd server
   npm install
   ```

3. **Install Client Dependencies:**
   ```bash
   cd ../client
   npm install
   ```

4. **Start the Development Servers:**
   Launch the backend API and frontend simultaneously. Open two separate terminals:
   
   **Terminal 1 (Backend Server):**
   ```bash
   cd server
   npm run dev
   ```
   **Terminal 2 (Frontend Client):**
   ```bash
   cd client
   npm run dev
   ```

5. **Access the Application**: 
   Open `http://localhost:5173` (or the port Vite provides in your terminal) in your preferred browser and begin experiencing NexusBlog! 

---

## 📝 License

This project is built for the community and is open-source. It is available under the [MIT License](LICENSE).
