# GLITCH REALITY - Dimension Explorer 🌌

**Tagline:** Reality is a setting. Change it.

A chaotic web experience where each page refresh transports you to a completely different dimension. Only a few ever reach Dimension 07 with Reality Level 100%.

**Live Demo:** [Your Render URL here]

---

## What is this?

An interactive website that generates 6 completely different visual dimensions on every refresh. Each dimension has its own:
- Unique color palette
- Custom animations (matrix rain, void particles, space stars, etc.)
- Interactive chaos effects
- Reality meter (randomized 5-100%)
- Hidden easter eggs

**Secret:** There's a 7th dimension (Reality 100%) that's only accessible via a hidden URL.

---

## Features

🎨 **6 Unique Dimensions:**
1. **THE MATRIX** - Green code rain, scanlines, hacker aesthetic
2. **A E S T H E T I C** - Vaporwave vibes, retro grid, pink/purple gradients
3. **THE VOID** - Floating particles, existential quotes, minimalist darkness
4. **ERR0R_404** - Glitch effects, screen shake, corrupted reality
5. **DEEP SPACE** - Flying stars, zero gravity feel, cosmic blue
6. **SYSTEM FAILURE** - Blue Screen of Death parody, fake error messages

🎯 **Interactive Chaos:**
- Custom cursor with trailing circle
- Button that runs away from your mouse (5 times before giving up)
- Click anywhere for particle burst explosions
- Konami code easter egg (↑↑↓↓←→←→BA)
- Title text randomly scrambles with glitch characters
- Reality meter shows random percentage each load

📱 **Fully Responsive** - Works on mobile, tablet, desktop

---

## Installation & Setup
```bash
# Clone the repository
git clone https://github.com/mycook-droid/glitch-reality.git
cd glitch-reality

# Create virtual environment
python3 -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run locally
python app.py
```

Visit: `http://localhost:5000`

---

## Project Structure
```
glitch-reality/
├── app.py                 # Flask backend with dimension logic
├── requirements.txt       # Python dependencies
├── .gitignore            
├── static/
│   ├── style.css         # All dimension styles + animations
│   └── chaos.js          # Interactive effects + canvas animations
└── templates/
    ├── landing.html      # Home page with epic intro
    └── index.html        # Main dimension experience page
```

---

## Routes

### `/` - Landing Page
Epic opening screen with:
- Animated title with glitch effect
- Floating particle background
- Live counters (dimensions, lucky few who reached 100%)
- Warning message about reality confusion
- Professional footer with social links

### `/enter` - Random Dimension
Loads one of 6 random dimensions. Each refresh = new reality.

### `/reality100` - Secret Final Dimension
The legendary Dimension 07 with 100% Reality Level. Features:
- Golden color scheme
- Rising golden particles
- Reality meter locked at 100%
- "You actually made it. There is nothing here."

---

## Tech Stack

**Backend:**
- Python 3.x
- Flask (web framework)

**Frontend:**
- HTML5 Canvas (for particle effects, matrix rain, stars)
- CSS3 (animations, transitions, responsive design)
- Vanilla JavaScript (DOM manipulation, event handling)

**Fonts:**
- Bebas Neue (titles)
- Share Tech Mono (body text)
- Cormorant Garamond (landing quotes)

**Deployment:**
- Gunicorn (production server)
- Render / Any Python hosting platform

---

## How It Works

### 1. Backend (Flask)
`app.py` contains a `DIMENSIONS` list with 6 dimension objects. Each has:
```python
{
    'id': 'matrix',
    'name': 'THE MATRIX',
    'subtitle': 'You took the wrong pill.',
    'color': '#00FF41',
    'bg': '#000000',
    'vibe': 'matrix'
}
```

When you visit `/enter`, Flask picks a random dimension and passes it to the template.

### 2. Frontend (Jinja + CSS)
`index.html` uses Jinja templating:
```html
<body style="background-color: {{ d.bg_color }}; color: {{ d.color }};">
    <h1>{{ d.name }}</h1>
</body>
```

CSS uses CSS variables for dynamic theming:
```css
:root {
    --color: {{ d.color }};
    --bg: {{ d.bg }};
}
```

### 3. Canvas Animations (JS)
Each dimension has a unique canvas effect:
- **Matrix:** Falling characters in columns
- **Space:** 3D starfield with parallax
- **Void:** Randomly drifting particles
- **Vaporwave:** Rotating geometric shapes

All animations use `requestAnimationFrame()` for smooth 60fps rendering.

---

## Customization

### Add a New Dimension

**1. In `app.py`, add to DIMENSIONS list:**
```python
{
    'id': 'cyberpunk',
    'name': 'NEON CITY',
    'subtitle': 'Wake up, samurai.',
    'number': '08',
    'color': '#FF00FF',
    'bg': '#0a0014',
    'accent': '#FF00FF',
    'vibe': 'cyberpunk'
}
```

**2. In `style.css`, add dimension-specific styles:**
```css
body.vibe-cyberpunk {
    background: linear-gradient(180deg, #0a0014, #1a0028);
}
body.vibe-cyberpunk .main-title {
    color: #FF00FF;
    text-shadow: 0 0 20px #FF00FF;
}
```

**3. In `chaos.js`, add canvas animation:**
```javascript
else if (VIBE === 'cyberpunk') runCyberpunk();

function runCyberpunk() {
    // Your custom animation here
}
```

---

## Hidden Easter Eggs

🎮 **Konami Code:** Type ↑↑↓↓←→←→BA to reveal a secret message

🔗 **Reality 100%:** Visit `/reality100` directly (not linked anywhere on site)

🖱️ **Button Chase:** The "ENTER NEXT DIMENSION" button runs away from your cursor. Try to catch it!

---

## Deployment to Render

1. **Push to GitHub:**
```bash
git add .
git commit -m "glitch reality complete"
git push origin main
```

2. **Deploy on Render:**
   - Go to render.com → New Web Service
   - Connect GitHub repo
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `gunicorn app:app`
   - **Environment Variables:** 
     - `FLASK_ENV` = `production`

3. **Done!** Your site will be live at `your-app-name.onrender.com`

---

## Browser Support

✅ Chrome/Edge (recommended)  
✅ Firefox  
✅ Safari  
⚠️ IE11 (animations may not work)

---

## Performance Notes

- Canvas animations are GPU-accelerated
- CSS animations use `transform` and `opacity` for smooth 60fps
- Mobile: Reduced particle counts for better performance
- No external dependencies (except Google Fonts)

---

## Screenshots

*[Add screenshots of each dimension here]*

---

## Credits & Inspiration

Built with chaos and too much coffee by **Mohd Zishan**

Inspired by:
- Glitch art aesthetic
- Y2K/vaporwave nostalgia
- Matrix (1999)
- That one weird website you found at 3 AM

---

## Connect

- **GitHub:** [@mycook-droid](https://github.com/mycook-droid)
- **LinkedIn:** [mohd-zishan79](https://linkedin.com/in/mohd-zishan79)
- **Instagram:** [@zayshan_](https://instagram.com/zayshan_)
- **Email:** mdstz786091@gmail.com

---

## License

MIT License - Do whatever you want with this code. Reality isn't real anyway.

---

## Warning ⚠️

Side effects may include:
- Existential confusion
- Temporary reality detachment
- Inability to see websites normally again
- Sudden urge to build more chaotic projects

**Disclaimer:** Not responsible for lost realities or identity crises.

---

## Future Features (Maybe)

- [ ] Sound effects per dimension
- [ ] User-submitted dimensions
- [ ] Leaderboard for Reality 100% finders
- [ ] Save favorite dimensions
- [ ] Share dimension snapshots
- [ ] More easter eggs (you'll have to find them)

---

**Remember:** Only a few ever reach Reality Level 100%. Most don't make it past Dimension 03.

*Are you ready to enter the multiverse?*
