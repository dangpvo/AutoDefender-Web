# AutoDefender

**AutoDefender** is a live cyberattack monitoring dashboard that visualizes **real-time global cyberattacks** and **live car component attack activities**.  
Built with **React** and **Supabase**, the app features both **2D and 3D interactive maps** and is fully **responsive** across devices.

---

## 🚀 Features

- 🌐 **Global Cyberattack Visualization**

  - Displays simulated (dummy) real-time global cyberattacks.
  - Supports **2D map** (Maplibre + DeckGL) and **3D globe** (react-globe.gl) with smooth animations.

- 🚗 **Car Component Live Attack Dashboard**

  - Shows attack activities targeting car components connected to the cloud.
  - Includes dummy data for major brands like **Honda** and **Volkswagen**.
  - Visualized with **Recharts** for clear and dynamic analytics.

- 🔐 **User Authentication**

  - Secure login and registration using **Supabase Auth**.

- 📊 **Interactive Data Visualization**

  - Dynamic charts and analytics for monitoring trends in real time.

- 📱 **Responsive Design**

  - Fully optimized for desktop, tablet, and mobile screens.

- 🧭 **Routing**
  - Navigation and page management handled by **React Router DOM**.

---

## 🧩 Tech Stack

| Category       | Technology        |
| -------------- | ----------------- |
| Frontend       | React.js          |
| Authentication | Supabase          |
| Routing        | React Router DOM  |
| Charts         | Recharts          |
| 2D Map         | DeckGL + Maplibre |
| 3D Globe       | react-globe.gl    |

---

## ⚙️ Installation

```bash
# Clone the repository
git clone git@github.com:dangpvo/AutoDefender-Web.git

# Navigate to the project folder
cd AutoDefender

# Install dependencies
npm install

# Create a .env file and add your Supabase credentials
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Run the development server
npm run dev
```

The app will be available at:
👉 **[http://localhost:5173](http://localhost:5173)**

---

## 🧠 Project Structure

```
AutoDefender/
├── src/
│   ├── components/       # Reusable UI components
│   ├── pages/            # Dashboard, Auth, and Map pages
│   ├── utils/            # Supabase and data handling
│   ├── assets/           # Images, icons
│   ├── App.jsx           # Main application
│   ├── main.jsx          # Entry point
│   └── routes/           # Routing setup
└── public/
```
