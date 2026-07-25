# IELTS Core - Customization Guide

Complete guide to personalizing your IELTS Core platform.

---

## 🎨 Quick Customizations (No Coding Required)

### 1. Change Website Name

**Find this line** (around line 75):
```html
<h1 class="text-2xl font-bold">IELTS Core</h1>
```

**Change to:**
```html
<h1 class="text-2xl font-bold">Your Institute Name</h1>
```

**Also change the page title** (line 6):
```html
<title>Your Institute - IELTS Preparation</title>
```

---

### 2. Change Creator Name & Facebook Link

**Find footer section** (around line 850):
```html
<p class="text-lg">Created by <span class="font-bold text-purple-400">Shair Islam</span></p>
```

**Change to:**
```html
<p class="text-lg">Created by <span class="font-bold text-purple-400">Your Name</span></p>
```

**Change Facebook link:**
```html
<a href="https://www.facebook.com/share/1JgLnEPVzA/?mibextid=wwXIfr" target="_blank">
```

**To:**
```html
<a href="YOUR_FACEBOOK_URL" target="_blank">
```

---

### 3. Change Hero Title

**Find hero section** (around line 110):
```html
<h1 class="hero-title mb-6">Master Your IELTS Journey</h1>
```

**Change to anything you want:**
```html
<h1 class="hero-title mb-6">Achieve Your Dream Score</h1>
<h1 class="hero-title mb-6">IELTS Success Starts Here</h1>
<h1 class="hero-title mb-6">Your Path to IELTS Excellence</h1>
```

---

### 4. Change Welcome Message

**Find the paragraph below hero title** (around line 112):
```html
<p class="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
    Welcome to IELTS Core - Your premium platform for comprehensive IELTS preparation...
</p>
```

**Customize it:**
```html
<p class="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
    Your custom welcome message here...
</p>
```

---

## 🎨 Color Customization

### Change Primary Color Theme

**Find button styles** (around line 55):
```css
.btn-premium {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

**Popular Color Schemes:**

#### Ocean Blue
```css
.btn-premium {
    background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}
```

#### Sunset Orange
```css
.btn-premium {
    background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
}
```

#### Forest Green
```css
.btn-premium {
    background: linear-gradient(135deg, #134E5E 0%, #71B280 100%);
}
```

#### Royal Purple
```css
.btn-premium {
    background: linear-gradient(135deg, #8E2DE2 0%, #4A00E0 100%);
}
```

#### Crimson Red
```css
.btn-premium {
    background: linear-gradient(135deg, #f12711 0%, #f5af19 100%);
}
```

#### Professional Blue
```css
.btn-premium {
    background: linear-gradient(135deg, #2E3192 0%, #1BFFFF 100%);
}
```

---

### Change Background Gradient

**Find body style** (around line 25):
```css
body {
    background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
}
```

**Alternatives:**

#### Dark Blue Ocean
```css
background: linear-gradient(135deg, #000428, #004e92);
```

#### Dark Purple Night
```css
background: linear-gradient(135deg, #2c003e, #512b58, #2c003e);
```

#### Dark Green Forest
```css
background: linear-gradient(135deg, #0f2027, #203a43, #2c5364);
```

#### Professional Dark
```css
background: linear-gradient(135deg, #1e1e1e, #2d2d2d, #1e1e1e);
```

---

### Change Skill Card Colors

**Find skill cards** (around lines 150-250):

**Listening Card:**
```html
<i class="fas fa-headphones text-blue-400"></i>
```
Change `text-blue-400` to:
- `text-green-400` (green)
- `text-purple-400` (purple)
- `text-pink-400` (pink)
- `text-yellow-400` (yellow)
- `text-red-400` (red)

Do the same for Reading, Writing, Speaking cards.

---

## 📝 Text Customization

### Change Button Text

**Get Started Button:**
```html
<button class="btn-premium" onclick="showPage('dashboard')">
    Get Started <i class="fas fa-arrow-right ml-2"></i>
</button>
```

**Change to:**
```html
<button class="btn-premium" onclick="showPage('dashboard')">
    Start Learning <i class="fas fa-arrow-right ml-2"></i>
</button>
```

**Or:**
```html
<button class="btn-premium" onclick="showPage('dashboard')">
    Begin Your Journey <i class="fas fa-arrow-right ml-2"></i>
</button>
```

---

### Change Skill Descriptions

**Find skill cards** (around line 150):

**Example - Listening Card:**
```html
<p class="text-gray-300 mb-4">
    Practice with authentic audio materials and improve your listening comprehension
</p>
```

**Customize:**
```html
<p class="text-gray-300 mb-4">
    Master listening skills with professional audio materials and exercises
</p>
```

---

## 🔤 Font Customization

### Change Font Family

**Current fonts** (line 10):
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
```

**To use different fonts:**

1. Go to [Google Fonts](https://fonts.google.com)
2. Choose your fonts
3. Copy the link they provide
4. Replace the existing link

**Popular Combinations:**

#### Roboto + Open Sans
```html
<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;600;700&family=Roboto:wght@300;400;500;700&display=swap" rel="stylesheet">
```

Then update CSS (line 24):
```css
body {
    font-family: 'Open Sans', sans-serif;
}

h1, h2, h3, h4, h5, h6 {
    font-family: 'Roboto', sans-serif;
}
```

#### Montserrat + Lato
```html
<link href="https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700&family=Montserrat:wght@300;400;600;700;800&display=swap" rel="stylesheet">
```

```css
body {
    font-family: 'Lato', sans-serif;
}

h1, h2, h3, h4, h5, h6 {
    font-family: 'Montserrat', sans-serif;
}
```

---

## 🎭 Icon Customization

### Change Navigation Icons

**Find navigation section** (around line 80):
```html
<a href="#" class="nav-link active" onclick="showPage('home')">
    <i class="fas fa-home mr-2"></i>Home
</a>
```

**Change icon class:**
- `fa-home` → `fa-house`
- `fa-tachometer-alt` → `fa-chart-line`
- `fa-book` → `fa-book-open`
- `fa-headphones` → `fa-headphones-alt`

**Browse all icons:** [fontawesome.com/icons](https://fontawesome.com/icons)

---

### Change Skill Card Icons

**Example:**
```html
<i class="fas fa-headphones text-blue-400"></i>
```

**Alternative icon styles:**
- `fas` = Solid
- `far` = Regular
- `fal` = Light (Pro only)
- `fab` = Brands

---

## 🌐 Add New Language Support

### Add Urdu/Bengali/Arabic Text

**Example - Adding Urdu heading:**
```html
<h2 class="text-4xl font-bold text-center mb-12">
    چار مہارتوں میں مہارت حاصل کریں
    <br>
    <small class="text-xl">Master All Four Skills</small>
</h2>
```

**For right-to-left text:**
```html
<p dir="rtl" class="text-xl">
    آپ کا متن یہاں
</p>
```

---

## 📱 Mobile Menu Customization

### Change Mobile Menu Icon

**Find mobile menu button** (line 74):
```html
<i class="fas fa-bars text-2xl"></i>
```

**Change to:**
- `fa-bars` (default hamburger)
- `fa-stream` (different style)
- `fa-ellipsis-v` (vertical dots)
- `fa-grip-lines` (lines)

---

## 🎨 Advanced Color Customization

### Create Your Own Color Scheme

**Step 1: Choose colors**
Use a color picker: [coolors.co](https://coolors.co/generate)

**Step 2: Replace colors throughout**

Find and replace all instances of:
- `#667eea` (primary purple)
- `#764ba2` (secondary purple)
- `#f093fb` (light pink)
- `#f5576c` (dark pink)

**Example custom theme:**
```css
/* Find all instances of #667eea and replace with your color */
/* Find all instances of #764ba2 and replace with your color */
```

---

## 🖼️ Add Logo

### Add Logo to Navigation

**Find logo section** (line 72):
```html
<div class="flex items-center space-x-3">
    <i class="fas fa-graduation-cap text-3xl text-purple-400"></i>
    <h1 class="text-2xl font-bold">IELTS Core</h1>
</div>
```

**Replace with image:**
```html
<div class="flex items-center space-x-3">
    <img src="your-logo.png" alt="Logo" class="h-10">
    <h1 class="text-2xl font-bold">IELTS Core</h1>
</div>
```

**Or remove icon:**
```html
<div class="flex items-center space-x-3">
    <h1 class="text-2xl font-bold">IELTS Core</h1>
</div>
```

---

## 🎯 Add New Features Section

### Add "Why Choose Us" Section

**Add after features section** (around line 280):
```html
<div class="mb-20">
    <h2 class="text-4xl font-bold text-center mb-12">Why Choose IELTS Core?</h2>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div class="glass p-8 text-center">
            <i class="fas fa-star text-6xl mb-4 text-yellow-400"></i>
            <h3 class="text-2xl font-bold mb-3">Expert Content</h3>
            <p class="text-gray-300">
                Curated by experienced IELTS instructors
            </p>
        </div>
        
        <div class="glass p-8 text-center">
            <i class="fas fa-clock text-6xl mb-4 text-blue-400"></i>
            <h3 class="text-2xl font-bold mb-3">24/7 Access</h3>
            <p class="text-gray-300">
                Study anytime, anywhere, at your own pace
            </p>
        </div>
        
        <div class="glass p-8 text-center">
            <i class="fas fa-chart-line text-6xl mb-4 text-green-400"></i>
            <h3 class="text-2xl font-bold mb-3">Track Progress</h3>
            <p class="text-gray-300">
                Monitor your improvement with detailed statistics
            </p>
        </div>
        
    </div>
</div>
```

---

## 📊 Customize Dashboard

### Change Progress Percentages

**Find progress section** (around line 450):
```html
<div class="flex justify-between mb-2">
    <span class="font-semibold">Listening</span>
    <span class="text-gray-400">65%</span>
</div>
<div class="progress-bar">
    <div class="progress-fill" style="width: 65%"></div>
</div>
```

**Change the percentage:**
```html
<span class="text-gray-400">80%</span>
...
<div class="progress-fill" style="width: 80%"></div>
```

---

### Add New Statistics Cards

**After existing cards** (around line 430):
```html
<div class="glass p-6">
    <div class="flex items-center justify-between mb-4">
        <i class="fas fa-trophy text-4xl text-yellow-400"></i>
        <span class="text-3xl font-bold">7.5</span>
    </div>
    <h3 class="text-lg font-semibold">Target Score</h3>
    <p class="text-gray-400">Your goal</p>
</div>
```

---

## 🎵 Customize Audio Player

### Change Audio Player Style

**Find audio player** (in listening section):
```html
<audio controls class="w-full">
    <source src="${audioSrc}" type="audio/mpeg">
</audio>
```

**Add custom styling:**
```html
<audio controls class="w-full" style="border-radius: 10px; filter: brightness(0.9);">
    <source src="${audioSrc}" type="audio/mpeg">
</audio>
```

---

## 📝 Customize Form Placeholders

### Change Input Placeholders

**Example - Reading title input:**
```html
<input type="text" id="reading-title" placeholder="Enter reading passage title">
```

**Change to:**
```html
<input type="text" id="reading-title" placeholder="e.g., Climate Change Article">
```

**Do this for all inputs in Admin panel.**

---

## 🎨 Glassmorphism Customization

### Adjust Transparency

**Find glass effect** (around line 35):
```css
.glass {
    background: rgba(255, 255, 255, 0.1);
}
```

**More transparent:**
```css
background: rgba(255, 255, 255, 0.05);
```

**Less transparent:**
```css
background: rgba(255, 255, 255, 0.2);
```

---

### Adjust Blur Amount

```css
.glass {
    backdrop-filter: blur(10px);
}
```

**More blur:**
```css
backdrop-filter: blur(20px);
```

**Less blur:**
```css
backdrop-filter: blur(5px);
```

---

## 🎭 Animation Customization

### Change Animation Speed

**Find animations** (around line 40):
```css
.fade-in {
    animation: fadeIn 0.6s ease-in;
}
```

**Faster:**
```css
animation: fadeIn 0.3s ease-in;
```

**Slower:**
```css
animation: fadeIn 1s ease-in;
```

---

### Disable Animations

**If you want no animations:**
```css
.fade-in {
    /* animation: fadeIn 0.6s ease-in; */
}

.slide-in {
    /* animation: slideIn 0.5s ease-out; */
}

.skill-card:hover {
    /* transform: scale(1.05) translateY(-10px); */
}
```

---

## 📱 Mobile Responsiveness Tweaks

### Adjust Mobile Breakpoints

**Change when layout switches:**
```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
```

**Breakdown:**
- `grid-cols-1` = Mobile (1 column)
- `md:grid-cols-2` = Tablet (2 columns)
- `lg:grid-cols-4` = Desktop (4 columns)

**To show 2 columns on mobile:**
```html
<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
```

---

## 🔘 Button Customization

### Change Button Shape

**Current (rounded):**
```css
border-radius: 50px;
```

**Square:**
```css
border-radius: 5px;
```

**Very rounded:**
```css
border-radius: 100px;
```

---

### Change Button Size

**Current:**
```css
padding: 14px 32px;
```

**Smaller:**
```css
padding: 10px 24px;
```

**Larger:**
```css
padding: 18px 40px;
```

---

## 🎨 Complete Color Themes

### Blue Professional Theme

```css
/* Replace button gradients */
.btn-premium {
    background: linear-gradient(135deg, #2E3192 0%, #1BFFFF 100%);
}

.btn-secondary {
    background: linear-gradient(135deg, #00B4DB 0%, #0083B0 100%);
}

/* Replace background */
body {
    background: linear-gradient(135deg, #0a1f3b, #1a3a52, #0a1f3b);
}

/* Replace hero gradient */
.hero-title {
    background: linear-gradient(135deg, #2E3192 0%, #1BFFFF 100%);
}
```

---

### Green Nature Theme

```css
.btn-premium {
    background: linear-gradient(135deg, #134E5E 0%, #71B280 100%);
}

.btn-secondary {
    background: linear-gradient(135deg, #43C6AC 0%, #191654 100%);
}

body {
    background: linear-gradient(135deg, #0f2027, #203a43, #2c5364);
}

.hero-title {
    background: linear-gradient(135deg, #134E5E 0%, #71B280 100%);
}
```

---

## 🌙 Add Dark/Light Mode Toggle (Advanced)

**Add this JavaScript:**

```javascript
// Add toggle button in navigation
function toggleDarkMode() {
    document.body.classList.toggle('light-mode');
    localStorage.setItem('darkMode', 
        document.body.classList.contains('light-mode') ? 'off' : 'on'
    );
}

// Load preference
if (localStorage.getItem('darkMode') === 'off') {
    document.body.classList.add('light-mode');
}
```

**Add CSS:**
```css
body.light-mode {
    background: linear-gradient(135deg, #f5f7fa, #c3cfe2);
}

body.light-mode .glass {
    background: rgba(0, 0, 0, 0.05);
}

body.light-mode {
    color: #333;
}
```

**Add button in navigation:**
```html
<button onclick="toggleDarkMode()" class="btn-premium">
    <i class="fas fa-moon"></i>
</button>
```

---

## 🎯 Quick Reference: Common Changes

### Text Changes
- **Site name:** Line 75
- **Hero title:** Line 110
- **Footer:** Line 850
- **Descriptions:** Throughout skill cards

### Color Changes
- **Primary gradient:** Line 55 (.btn-premium)
- **Background:** Line 25 (body)
- **Hero text:** Line 85 (.hero-title)

### Structure Changes
- **Add section:** After line 280
- **Add feature:** Inside features grid
- **Add stat:** Inside dashboard grid

---

## 💡 Tips for Customization

1. **Make backups** before changing anything
2. **Test changes** in browser after each edit
3. **Use Ctrl+F** to find specific text
4. **Change one thing** at a time
5. **Keep comments** to remember what you changed
6. **Use browser inspector** (F12) to test colors

---

## 🔧 Testing Your Changes

**After each change:**
1. Save the file
2. Refresh browser (F5 or Ctrl+R)
3. Check if it looks good
4. Test on mobile (browser dev tools)
5. If broken, undo and try again

---

## 📚 Learning Resources

**To learn more:**
- **Colors:** [coolors.co](https://coolors.co)
- **Fonts:** [fonts.google.com](https://fonts.google.com)
- **Icons:** [fontawesome.com](https://fontawesome.com)
- **Gradients:** [cssgradient.io](https://cssgradient.io)
- **HTML/CSS:** [w3schools.com](https://w3schools.com)

---

**Happy customizing! Make IELTS Core truly yours! 🎨✨**

---

Created by Shair Islam
IELTS Core - Premium IELTS Preparation Platform
