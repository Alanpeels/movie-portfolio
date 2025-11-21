# 🎬 Alan Lee Studios - Cinematic Portfolio

A movie-themed portfolio website showcasing Alan Lee's projects as cinematic experiences. Built with React, Vite, Tailwind CSS, and Framer Motion.

## ✨ Features

- **Cinematic Design**: Movie poster-style project presentations
- **Interactive Elements**: Hover effects, modals, and smooth animations
- **Responsive Layout**: Optimized for all device sizes
- **Smooth Scrolling**: Seamless navigation between sections
- **Modern Tech Stack**: React 18+, Vite, Tailwind CSS, Framer Motion

## 🎭 Project Showcase

The portfolio presents 4 main projects as movie posters:

1. **RoboScribe: The Audio Intelligence Chronicles** - Discord bot for voice transcription
2. **SharePoint Platform: The Workflow Revolution** - Government workflow automation
3. **Theta Tau Website: The Brotherhood Platform** - Fraternity management system
4. **Autonomous Trash-Cleaning Robot: The Environmental Guardian** - Robotics project

## 🛠️ Tech Stack

- **Frontend**: React 18+ with Vite
- **Styling**: Tailwind CSS with custom cinema theme
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Scroll**: React Scroll for smooth navigation

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd movie-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## 📁 Project Structure

```
movie-portfolio/
├── public/
│   ├── images/          # Movie poster images
│   └── favicon.ico
├── src/
│   ├── components/      # React components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── MoviePoster.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── projects.js  # Project data
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── tailwind.config.js
```

## 🎨 Design System

### Color Palette
- **Primary Background**: Dark navy/black (#0a0a0f, #1a1a2e)
- **Accent Colors**: Gold (#d4af37), Electric Blue (#00d4ff), Crimson (#dc143c)
- **Text**: White (#ffffff), Light Gray (#e0e0e0)

### Typography
- **Headers**: Bebas Neue (cinematic, bold)
- **Body Text**: Roboto (clean, readable)

## 📱 Responsive Design

- **Desktop**: 1024px+ (2x2 poster grid)
- **Tablet**: 768px-1023px (stacked layout)
- **Mobile**: <768px (single column)

## 🎬 Key Features

### Movie Poster Components
- Hover effects with scale animations
- Modal overlays with detailed project information
- Film credit-style layouts
- Genre badges and director credits

### Animations
- Smooth page transitions
- Scroll-triggered animations
- Hover effects and micro-interactions
- Loading states and transitions

### Navigation
- Fixed navbar with scroll effects
- Smooth scroll between sections
- Mobile-responsive hamburger menu
- Active section highlighting

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npx vercel
```

### Deploy to Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

## 📝 Customization

### Adding New Projects
1. Add project data to `src/data/projects.js`
2. Add corresponding poster image to `public/images/`
3. Update the project array with new project details

### Styling
- Modify `tailwind.config.js` for theme customization
- Update `src/index.css` for global styles
- Component-specific styles use Tailwind classes

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Contact

- **Email**: Leealan0902@gmail.com
- **LinkedIn**: [linkedin.com/in/alan-lee-cs](https://linkedin.com/in/alan-lee-cs)
- **GitHub**: [github.com/Alanpeels](https://github.com/Alanpeels)

---

Built with ❤️ by Alan Lee