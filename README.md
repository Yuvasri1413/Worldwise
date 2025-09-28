# 🌍 WORLDWISE

<div align="center">

![Worldwise Logo](public/logo.png)

**Explore, save, and organize cities you've visited around the world**

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-4.x-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Leaflet](https://img.shields.io/badge/Leaflet-1.9-199900?style=flat-square&logo=leaflet&logoColor=white)](https://leafletjs.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

</div>

## 📖 About

Worldwise is a modern travel companion app that helps you track and visualize the cities you've visited. Built with cutting-edge web technologies, it provides an intuitive interface for managing your travel memories with interactive maps and detailed city information.

### ✨ Key Features

- 🗺️ **Interactive Maps** - Visualize your visited cities on beautiful Leaflet maps
- 🔐 **Authentication** - Secure access with fake auth system for demo purposes
- 📱 **Responsive Design** - Works seamlessly across all devices
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development and builds
- 🎯 **Code Splitting** - Optimized loading with lazy-loaded pages
- 💾 **Data Persistence** - Automatic saving to localStorage in production
- 🏙️ **City Management** - Add, view, and organize your visited cities
- 🌍 **Country Aggregation** - See your travel progress by country

### 🛠️ Tech Stack

| Category | Technology | Purpose |
|----------|------------|---------|
| **Frontend** | React 18 | UI framework |
| **Build Tool** | Vite | Fast development & building |
| **Routing** | React Router 6 | Client-side routing with protected routes |
| **Maps** | Leaflet + react-leaflet | Interactive map functionality |
| **API** | json-server | Mock API for development |
| **Styling** | CSS Modules | Scoped component styling |

---

## 🚀 Quick Start

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (version 16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Worldwise
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

### 🎮 Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| **Development** | `npm run dev` | Start Vite dev server (http://localhost:5173) |
| **API Server** | `npm run server` | Start json-server API (http://localhost:9000) |
| **Build** | `npm run build` | Build for production |
| **Preview** | `npm run preview` | Preview production build locally |

### 🔧 Development Workflow

For the best development experience, run both servers simultaneously:

**Terminal 1 - Frontend Development:**
```bash
npm run dev
```
*Opens at http://localhost:5173 with hot reload*

**Terminal 2 - API Server:**
```bash
npm run server
```
*Runs at http://localhost:9000 with auto-reload on data changes*

> 💡 **Tip**: The json-server watches `data/cities.json` and simulates a real REST API with realistic delays for better development experience.

---

## 📱 How to Use

### 🔐 Authentication

Worldwise uses a demo authentication system. Use these credentials to access the app:

| Field | Value |
|-------|-------|
| **Email** | `jack@example.com` |
| **Password** | `qwerty` |

> 🔒 **Note**: This is a fake authentication system for demonstration purposes only.

### 🗺️ App Navigation

Once logged in, you'll have access to the protected app area with the following routes:

#### Public Routes
- **`/`** - Landing page with app overview
- **`/product`** - Product information and features
- **`/pricing`** - Pricing plans and options
- **`/login`** - Authentication form

#### Protected Routes (`/app`)
- **`/app/cities`** - View all your saved cities
- **`/app/cities/:id`** - Detailed view of a specific city
- **`/app/countries`** - Countries overview with city counts
- **`/app/form`** - Add new cities to your collection

### 💾 Data Management

| Environment | Storage Method | Location |
|-------------|----------------|----------|
| **Development** | json-server API | `http://localhost:9000` (reads from `data/cities.json`) |
| **Production** | Browser localStorage | Automatically persists in user's browser |

> 📝 **Development Tip**: Edit `data/cities.json` to add sample data during development. Changes are automatically reflected in the API.

---

## 🏗️ Project Architecture

### 📁 Directory Structure

```
Worldwise/
├── 📁 src/                          # Source code
│   ├── 📄 App.jsx                   # Main app component with routing
│   ├── 📁 components/               # Reusable UI components
│   │   ├── 🗺️ Map.jsx              # Interactive map component
│   │   ├── 🏙️ CityList.jsx         # Cities listing component
│   │   ├── 🌍 CountryList.jsx      # Countries overview component
│   │   ├── 📝 Form.jsx             # Add city form
│   │   └── ...                     # Other UI components
│   ├── 📁 contexts/                 # React Context providers
│   │   ├── 🏙️ CitiesContext.jsx    # Cities state management
│   │   └── 🔐 FakeAuthContext.jsx  # Authentication context
│   ├── 📁 hooks/                    # Custom React hooks
│   │   ├── 📍 useGeolocation.js    # Browser geolocation hook
│   │   └── 🔗 useUrlPosition.js    # URL position parsing hook
│   ├── 📁 pages/                    # Route components (lazy-loaded)
│   │   ├── 🏠 Homepage.jsx         # Landing page
│   │   ├── 🔐 Login.jsx            # Authentication page
│   │   ├── 🛡️ ProtectedRoute.jsx   # Route protection wrapper
│   │   └── ...                     # Other page components
│   └── 📄 main.jsx                 # Application entry point
├── 📁 public/                       # Static assets
│   ├── 🖼️ logo.png                 # App logo
│   ├── 🗺️ bg.jpg                   # Background images
│   └── 📄 _redirects               # Netlify routing config
├── 📁 data/                         # Development data
│   └── 📄 cities.json              # Sample cities data
└── 📁 dist/                         # Production build output
```

### 🔧 Key Components

| Component | Purpose | Key Features |
|-----------|---------|--------------|
| **CitiesContext** | State management | API integration, CRUD operations |
| **FakeAuthContext** | Authentication | Login/logout, protected routes |
| **Map** | Interactive maps | Leaflet integration, city markers |
| **CityList** | City display | Grid layout, city cards |
| **CountryList** | Country overview | Aggregated city counts |
| **Form** | Add cities | Form validation, map integration |

---

## 🚀 Deployment

### 🌐 Netlify (Recommended)

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Drag and drop the `dist` folder to Netlify
   - Or connect your Git repository for automatic deployments

3. **SPA Routing**
   - The `public/_redirects` file is automatically included
   - Handles client-side routing for all routes

### 🔧 Other Static Hosts

For other hosting platforms (Vercel, GitHub Pages, etc.), ensure they support Single Page Application routing:

- **Vercel**: Automatic SPA support
- **GitHub Pages**: Add a `404.html` that redirects to `index.html`
- **Apache**: Add `.htaccess` with rewrite rules
- **Nginx**: Configure try_files directive

### 📦 Build Configuration

| Environment | API | Storage | Notes |
|-------------|-----|---------|-------|
| **Development** | json-server | `data/cities.json` | Mock API with delays |
| **Production** | None | localStorage | Client-side persistence |

---

## 🛠️ Development Notes

### 🗺️ Leaflet Integration

If map tiles or markers don't render properly, ensure Leaflet CSS is imported globally:

```css
/* In src/index.css */
@import "leaflet/dist/leaflet.css";
```

### 🔧 Common Issues

| Issue | Solution |
|-------|----------|
| **Maps not loading** | Check Leaflet CSS import |
| **API errors** | Ensure json-server is running on port 9000 |
| **Build failures** | Clear `node_modules` and reinstall dependencies |
| **Routing issues** | Verify `_redirects` file is in `public/` folder |

### 🎯 Performance Tips

- **Code Splitting**: Pages are lazy-loaded for optimal performance
- **Image Optimization**: Use WebP format for better loading times
- **Bundle Analysis**: Run `npm run build` and check bundle size

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Leaflet** - For the amazing mapping library
- **React** - For the powerful UI framework
- **Vite** - For the lightning-fast build tool
- **json-server** - For the simple API simulation

---

<div align="center">

**Made with ❤️ for travelers and developers**

[⬆ Back to Top](#-worldwise)

</div>


