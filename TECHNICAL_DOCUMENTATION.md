# IELTS Core - Technical Documentation

## Table of Contents
1. [Architecture Overview](#architecture-overview)
2. [Code Structure](#code-structure)
3. [LocalStorage Schema](#localstorage-schema)
4. [Function Reference](#function-reference)
5. [Customization Guide](#customization-guide)
6. [Adding New Features](#adding-new-features)

---

## Architecture Overview

### Technology Stack
- **HTML5**: Semantic markup and structure
- **CSS3**: Custom styles + Tailwind CSS via CDN
- **JavaScript (Vanilla)**: No frameworks, pure JavaScript
- **LocalStorage API**: Client-side data persistence
- **MediaRecorder API**: Voice recording functionality
- **FileReader API**: File upload and processing

### Design Pattern
- **Single Page Application (SPA)**: All pages in one HTML file
- **Component-based**: Each section acts as a separate page
- **Data-driven**: Content loaded from LocalStorage dynamically
- **Responsive First**: Mobile-first design approach

---

## Code Structure

### HTML Structure
```
index.html
├── <head>
│   ├── Meta tags
│   ├── Tailwind CSS CDN
│   ├── Google Fonts
│   ├── Font Awesome Icons
│   └── Custom CSS (<style> tag)
│
├── <body>
│   ├── Navigation Bar
│   │   ├── Logo
│   │   ├── Mobile menu toggle
│   │   └── Navigation links
│   │
│   ├── Page Sections
│   │   ├── Home Page (#home-page)
│   │   ├── Dashboard (#dashboard-page)
│   │   ├── Admin Panel (#admin-page)
│   │   ├── Reading (#reading-page)
│   │   ├── Listening (#listening-page)
│   │   ├── Writing (#writing-page)
│   │   └── Speaking (#speaking-page)
│   │
│   ├── Footer
│   │   ├── Creator info
│   │   ├── Facebook link
│   │   └── Copyright
│   │
│   └── JavaScript (<script> tag)
│       ├── Navigation functions
│       ├── Admin functions (CRUD operations)
│       ├── Display functions (render content)
│       ├── Recording functions
│       └── Utility functions
```

### CSS Architecture

#### Custom Properties
```css
/* Main gradient background */
background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);

/* Glassmorphism effect */
.glass {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border-radius: 20px;
    border: 1px solid rgba(255, 255, 255, 0.2);
}
```

#### Key Classes
- `.glass`: Glassmorphism card effect
- `.glass-dark`: Darker glass variant
- `.btn-premium`: Primary gradient button
- `.btn-secondary`: Secondary gradient button
- `.skill-card`: Animated skill card
- `.nav-link`: Navigation link styles
- `.page-section`: Page container (hidden by default)
- `.fade-in`: Fade-in animation

---

## LocalStorage Schema

### Data Keys
All data is stored in browser's LocalStorage with these keys:

#### 1. readingMaterials
```javascript
[
  {
    id: 1234567890,              // Timestamp
    title: "Climate Change",      // String
    passage: "Full text...",      // String
    questions: ["Q1", "Q2"],      // Array of strings
    answers: ["A1", "A2"],        // Array of strings
    pdfName: "file.pdf",          // String or null
    pdfData: "data:base64...",    // Base64 encoded or null
    date: "2024-01-01T00:00:00"   // ISO date string
  }
]
```

#### 2. listeningMaterials
```javascript
[
  {
    id: 1234567890,
    title: "Part 1 Practice",
    questions: ["Q1", "Q2"],
    answers: ["A1", "A2"],
    audioUrl: "https://...",      // String or null
    audioName: "audio.mp3",       // String or null
    audioData: "data:base64...",  // Base64 encoded or null
    date: "2024-01-01T00:00:00"
  }
]
```

#### 3. writingTasks
```javascript
[
  {
    id: 1234567890,
    type: "task1",                // "task1" or "task2"
    question: "Full question...",
    sample: "Sample answer...",   // String or empty
    date: "2024-01-01T00:00:00"
  }
]
```

#### 4. speakingQuestions
```javascript
{
  "part1": [
    {
      id: 1234567890,
      questions: ["Q1", "Q2", "Q3"],
      date: "2024-01-01T00:00:00"
    }
  ],
  "part2": [...],
  "part3": [...]
}
```

#### 5. writingDrafts
```javascript
[
  {
    id: 1234567890,
    content: "Student's written response...",
    date: "2024-01-01T00:00:00"
  }
]
```

#### 6. speakingRecordings
```javascript
[
  {
    id: 1234567890,
    audioData: "data:audio/wav;base64...",
    duration: 120,                // Seconds
    date: "2024-01-01T00:00:00"
  }
]
```

---

## Function Reference

### Navigation Functions

#### `showPage(pageName)`
Switches between different sections of the SPA.

```javascript
/**
 * @param {string} pageName - Name of page (e.g., 'home', 'reading')
 */
function showPage(pageName) {
    // Hide all pages
    // Show selected page
    // Update navigation
    // Load page-specific content
}
```

**Usage:**
```javascript
showPage('reading');  // Shows reading page
```

---

### Admin Functions (CRUD Operations)

#### `saveReadingMaterial()`
Saves reading passage to LocalStorage.

**Process:**
1. Get form values
2. Validate required fields
3. Read PDF file (if provided)
4. Convert to base64
5. Create material object
6. Save to LocalStorage
7. Clear form

**Code:**
```javascript
function saveReadingMaterial() {
    const title = document.getElementById('reading-title').value;
    const passage = document.getElementById('reading-passage').value;
    // ... validation
    
    let materials = JSON.parse(localStorage.getItem('readingMaterials') || '[]');
    materials.push(material);
    localStorage.setItem('readingMaterials', JSON.stringify(materials));
}
```

#### `saveListeningMaterial()`
Similar to reading, handles audio files.

#### `saveWritingTask()`
Saves writing task questions.

#### `saveSpeakingQuestions()`
Saves speaking questions organized by part.

#### `clearAllData()`
Deletes all data from LocalStorage (with confirmation).

---

### Display Functions

#### `loadReadingMaterials()`
Fetches and displays all reading materials.

**Process:**
1. Get data from LocalStorage
2. Check if empty → show placeholder
3. Generate HTML for each material
4. Inject into DOM

**Example:**
```javascript
function loadReadingMaterials() {
    const materials = JSON.parse(localStorage.getItem('readingMaterials') || '[]');
    const container = document.getElementById('reading-materials-list');
    
    if (materials.length === 0) {
        // Show "no materials" message
        return;
    }
    
    container.innerHTML = materials.map(material => `
        <div class="glass p-8">
            <h2>${material.title}</h2>
            <p>${material.passage}</p>
            <!-- ... questions and answers -->
        </div>
    `).join('');
}
```

#### `loadListeningMaterials()`
Similar to reading, includes audio player.

#### `showWritingTasks(taskType)`
Filters and displays Task 1 or Task 2.

#### `showSpeakingPart(part)`
Displays questions for selected speaking part.

---

### Recording Functions

#### `toggleRecording()`
Starts or stops voice recording.

**MediaRecorder API Usage:**
```javascript
async function toggleRecording() {
    if (recording) {
        // Stop recording
        mediaRecorder.stop();
    } else {
        // Request microphone access
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        
        // Create recorder
        mediaRecorder = new MediaRecorder(stream);
        
        // Handle data
        mediaRecorder.ondataavailable = (event) => {
            audioChunks.push(event.data);
        };
        
        // Save when stopped
        mediaRecorder.onstop = () => {
            const blob = new Blob(audioChunks, { type: 'audio/wav' });
            saveRecording(blob);
        };
        
        // Start recording
        mediaRecorder.start();
    }
}
```

#### `saveRecording(audioBlob)`
Converts audio blob to base64 and saves to LocalStorage.

**FileReader API:**
```javascript
function saveRecording(audioBlob) {
    const reader = new FileReader();
    reader.onload = function(e) {
        const recording = {
            id: Date.now(),
            audioData: e.target.result,  // base64
            duration: recordingSeconds,
            date: new Date().toISOString()
        };
        // Save to LocalStorage
    };
    reader.readAsDataURL(audioBlob);
}
```

#### `displayRecordings()`
Shows list of saved recordings with audio players.

#### `deleteRecording(id)`
Removes a recording from LocalStorage.

---

### Utility Functions

#### `toggleAnswers(id)`
Shows/hides answer sections.

```javascript
function toggleAnswers(id) {
    const div = document.getElementById(`answers-${id}`);
    div.classList.toggle('hidden');
}
```

#### `updateWordCount()`
Counts words in writing textarea.

```javascript
function updateWordCount() {
    const text = document.getElementById('writing-response').value;
    const words = text.trim().split(/\s+/).filter(word => word.length > 0);
    document.getElementById('word-count').textContent = words.length;
}
```

#### `updateDashboardStats()`
Updates dashboard statistics from LocalStorage.

```javascript
function updateDashboardStats() {
    const readingCount = JSON.parse(localStorage.getItem('readingMaterials') || '[]').length;
    // ... get other counts
    document.getElementById('reading-count').textContent = readingCount;
    // ... update other counts
}
```

---

## Customization Guide

### Changing Colors

#### Primary Gradient
Located in `.btn-premium` and `.progress-fill`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

**Change to:**
```css
/* Blue Ocean */
background: linear-gradient(135deg, #2E3192 0%, #1BFFFF 100%);

/* Sunset */
background: linear-gradient(135deg, #FF6B6B 0%, #FFE66D 100%);

/* Forest */
background: linear-gradient(135deg, #134E5E 0%, #71B280 100%);
```

#### Background Gradient
```css
background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
```

#### Glassmorphism Opacity
Adjust transparency:
```css
.glass {
    background: rgba(255, 255, 255, 0.1);  /* Change 0.1 to 0.05-0.3 */
}
```

### Adding New Pages

1. **Add HTML Section:**
```html
<section id="vocabulary-page" class="page-section">
    <div class="container mx-auto px-6">
        <h1>Vocabulary</h1>
        <!-- Your content -->
    </div>
</section>
```

2. **Add Navigation Link:**
```html
<a href="#" class="nav-link" onclick="showPage('vocabulary')">
    <i class="fas fa-book mr-2"></i>Vocabulary
</a>
```

3. **Add JavaScript Function:**
```javascript
if (pageName === 'vocabulary') {
    loadVocabulary();
}
```

### Adding New Features

#### Example: Add Tags to Reading Materials

1. **Update Schema:**
```javascript
const material = {
    // ... existing fields
    tags: ['academic', 'environment']
};
```

2. **Update Form:**
```html
<input type="text" id="reading-tags" placeholder="Tags (comma-separated)">
```

3. **Update Save Function:**
```javascript
tags: document.getElementById('reading-tags').value.split(',').map(t => t.trim())
```

4. **Update Display:**
```html
${material.tags.map(tag => `<span class="badge">${tag}</span>`).join('')}
```

---

## File Upload Best Practices

### PDF Files
```javascript
// Max size check
if (file.size > 10 * 1024 * 1024) {  // 10MB
    alert('File too large');
    return;
}

// Type check
if (!file.type.match('application/pdf')) {
    alert('Only PDF files allowed');
    return;
}
```

### Audio Files
```javascript
// Supported formats
const supportedFormats = ['audio/mpeg', 'audio/wav', 'audio/mp3'];

if (!supportedFormats.includes(file.type)) {
    alert('Unsupported audio format');
    return;
}
```

---

## Browser Compatibility

### Feature Support Matrix

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| LocalStorage | ✅ | ✅ | ✅ | ✅ |
| MediaRecorder | ✅ | ✅ | ⚠️ | ✅ |
| FileReader | ✅ | ✅ | ✅ | ✅ |
| Backdrop Filter | ✅ | ✅ | ✅ | ✅ |
| CSS Gradients | ✅ | ✅ | ✅ | ✅ |

⚠️ Safari: MediaRecorder support limited, may need polyfill

---

## Performance Optimization

### LocalStorage Limits
- **Maximum size:** ~5-10MB per origin
- **String storage only:** All data must be JSON
- **Synchronous:** Blocks main thread

### Tips:
1. **Compress data** before storing
2. **Lazy load** materials (don't load everything at once)
3. **Pagination** for large datasets
4. **Delete old recordings** regularly

### Example: Pagination
```javascript
function loadReadingMaterials(page = 1, perPage = 5) {
    const materials = JSON.parse(localStorage.getItem('readingMaterials') || '[]');
    const start = (page - 1) * perPage;
    const end = start + perPage;
    const paginated = materials.slice(start, end);
    // Display paginated materials
}
```

---

## Security Considerations

### XSS Prevention
Always sanitize user input before displaying:

```javascript
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Usage
container.innerHTML = `<p>${escapeHtml(userInput)}</p>`;
```

### LocalStorage Warnings
- Not encrypted
- Accessible via JavaScript
- Don't store sensitive data
- Can be cleared by user

---

## Debugging Tips

### Console Logging
```javascript
// Check LocalStorage
console.log('Reading Materials:', localStorage.getItem('readingMaterials'));

// Check data length
console.log('Total reading items:', 
    JSON.parse(localStorage.getItem('readingMaterials') || '[]').length
);
```

### Browser DevTools
1. **F12** → Open DevTools
2. **Application** tab → Local Storage
3. **Console** tab → Run JavaScript
4. **Network** tab → Check file uploads

---

## Testing Checklist

- [ ] All pages load correctly
- [ ] Navigation works on all pages
- [ ] Forms validate input
- [ ] Files upload successfully
- [ ] Audio plays correctly
- [ ] Recording saves properly
- [ ] Data persists after refresh
- [ ] Mobile responsive
- [ ] Works in different browsers
- [ ] LocalStorage under size limit

---

## Common Modifications

### Change Maximum File Size
```javascript
const MAX_FILE_SIZE = 20 * 1024 * 1024;  // 20MB

if (file.size > MAX_FILE_SIZE) {
    alert(`File must be under ${MAX_FILE_SIZE / 1024 / 1024}MB`);
    return;
}
```

### Add Search Functionality
```javascript
function searchMaterials(query) {
    const materials = JSON.parse(localStorage.getItem('readingMaterials') || '[]');
    return materials.filter(m => 
        m.title.toLowerCase().includes(query.toLowerCase()) ||
        m.passage.toLowerCase().includes(query.toLowerCase())
    );
}
```

### Export Data as JSON
```javascript
function exportData() {
    const data = {
        reading: localStorage.getItem('readingMaterials'),
        listening: localStorage.getItem('listeningMaterials'),
        writing: localStorage.getItem('writingTasks'),
        speaking: localStorage.getItem('speakingQuestions')
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: 'application/json'
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ielts-core-backup.json';
    a.click();
}
```

---

## Future Enhancement Ideas

1. **User Authentication** - Add login system
2. **Backend Integration** - Connect to server database
3. **Analytics** - Track user progress over time
4. **AI Integration** - Automated scoring for writing
5. **Collaborative Features** - Share materials between users
6. **PWA Support** - Install as mobile app
7. **Dark/Light Mode** - Theme switcher
8. **Multi-language** - Support multiple languages
9. **Cloud Sync** - Sync data across devices
10. **Premium Features** - Payment integration

---

## Code Maintainability

### Coding Standards
- Use meaningful variable names
- Add comments for complex logic
- Keep functions small and focused
- Use consistent indentation
- Follow DRY (Don't Repeat Yourself)

### Example: Good vs Bad
```javascript
// ❌ Bad
function f(x) {
    let y = JSON.parse(localStorage.getItem('r') || '[]');
    return y.filter(z => z.id === x)[0];
}

// ✅ Good
function getReadingMaterialById(id) {
    const materials = JSON.parse(localStorage.getItem('readingMaterials') || '[]');
    return materials.find(material => material.id === id);
}
```

---

## Resources

### APIs Used
- [LocalStorage API](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [MediaRecorder API](https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder)
- [FileReader API](https://developer.mozilla.org/en-US/docs/Web/API/FileReader)

### Libraries
- [Tailwind CSS](https://tailwindcss.com/)
- [Font Awesome](https://fontawesome.com/)
- [Google Fonts](https://fonts.google.com/)

---

**Created by Shair Islam**

For questions or contributions, visit the project repository or contact via Facebook.
