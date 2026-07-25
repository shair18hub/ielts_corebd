# IELTS Core - Premium IELTS Preparation Platform

Created by **Shair Islam**

A beautiful, professional IELTS learning platform built with HTML, CSS, and JavaScript.

---

## 🚀 How to Run the Website

### Method 1: Direct Open (Easiest)
1. Download the `index.html` file
2. Double-click on `index.html`
3. It will open in your default web browser
4. That's it! The website is ready to use

### Method 2: Using a Local Server (Recommended for better performance)
1. Install [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

---

## 📚 How to Use the Platform

### For Students:
1. **Home Page**: View the welcome screen and course overview
2. **Dashboard**: Check your progress and statistics
3. **Reading**: Practice reading passages and answer questions
4. **Listening**: Listen to audio materials and practice
5. **Writing**: Practice Task 1 and Task 2, save drafts
6. **Speaking**: Record your speaking responses

### For Admin (Content Management):
Use the **Admin** page to add all your materials

---

## 🎯 How to Add Content

### 1. Adding Reading Materials

**Step-by-step:**
1. Click on **Admin** in the navigation menu
2. Scroll to **"Add Reading Materials"** section
3. Fill in:
   - **Passage Title**: e.g., "Climate Change"
   - **Reading Passage**: Copy and paste the full passage text
   - **Questions**: Enter questions, one per line
   - **Answer Key**: Enter answers, one per line
   - **Upload PDF** (Optional): Click "Choose File" and select a PDF from your computer
4. Click **"Save Reading Material"**
5. Done! View it in the Reading page

**Example:**
```
Title: The History of Coffee

Passage: Coffee is one of the most popular beverages...

Questions:
1. When was coffee first discovered?
2. Which country produces the most coffee?
3. What are the health benefits of coffee?

Answers:
1. 9th century in Ethiopia
2. Brazil
3. Antioxidants and improved focus
```

---

### 2. Adding Listening Materials

**Step-by-step:**
1. Go to **Admin** page
2. Scroll to **"Add Listening Materials"**
3. Fill in:
   - **Listening Title**: e.g., "Part 1 - Introduction"
   - **Upload Audio**: Click "Choose File" and select an MP3 file
   - **Or Audio URL**: Paste a direct link to an MP3 file (e.g., from Google Drive, Dropbox)
   - **Questions**: Enter questions, one per line
   - **Answer Key**: Enter answers, one per line
4. Click **"Save Listening Material"**

**Two ways to add audio:**

**Option A - Upload from Computer:**
- Click "Choose File" under "Upload Audio (MP3)"
- Select your .mp3 or .wav file
- The file will be saved in browser storage

**Option B - Use Audio URL:**
- Upload your MP3 to Google Drive, Dropbox, or any file hosting
- Get the direct download link
- Paste the link in "Or Audio URL" field

---

### 3. Adding Writing Tasks

**Step-by-step:**
1. Go to **Admin** page
2. Scroll to **"Add Writing Tasks"**
3. Select:
   - **Task Type**: Choose "Task 1" or "Task 2"
4. Fill in:
   - **Task Question**: Enter the writing prompt
   - **Sample Answer** (Optional): Provide a model answer
5. Click **"Save Writing Task"**

**Example for Task 2:**
```
Question: Some people believe that technology has made our lives more complicated. To what extent do you agree or disagree?

Sample Answer: In recent years, technological advancement has transformed...
```

---

### 4. Adding Speaking Questions

**Step-by-step:**
1. Go to **Admin** page
2. Scroll to **"Add Speaking Questions"**
3. Select **Part**: Part 1, Part 2, or Part 3
4. Enter questions (one per line)
5. Click **"Save Speaking Questions"**

**Example for Part 1:**
```
Where are you from?
Do you work or study?
What do you do in your free time?
Do you like reading books?
```

**Example for Part 2:**
```
Describe a person you admire.
You should say:
- Who this person is
- How you know them
- What they have achieved
- And explain why you admire them
```

---

## 🎨 How to Customize the Website

### Change Website Name

**Find this line** (around line 75):
```html
<h1 class="text-2xl font-bold">IELTS Core</h1>
```

**Change to:**
```html
<h1 class="text-2xl font-bold">YOUR NAME</h1>
```

**Also change the title** (around line 6):
```html
<title>IELTS Core - Premium IELTS Preparation Platform</title>
```

---

### Change Creator Name

**Find this line** (around line 850):
```html
<p class="text-lg">Created by <span class="font-bold text-purple-400">Shair Islam</span></p>
```

**Change to:**
```html
<p class="text-lg">Created by <span class="font-bold text-purple-400">Your Name</span></p>
```

---

### Change Facebook Link

**Find this line** (around line 854):
```html
<a href="https://www.facebook.com/share/1JgLnEPVzA/?mibextid=wwXIfr"
```

**Replace with your Facebook profile URL:**
```html
<a href="YOUR_FACEBOOK_URL"
```

---

### Change Colors

The website uses a purple/blue gradient theme. To change colors:

**Primary Colors** (around line 55-60):
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

**Change to different colors:**
```css
/* Blue theme */
background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);

/* Green theme */
background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);

/* Orange theme */
background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
```

---

## 💾 Data Storage

### Where is data stored?
- All data is stored in your browser's **LocalStorage**
- Data persists even after closing the browser
- Each browser stores data separately (Chrome, Firefox, etc.)

### To backup your data:
1. Open browser console (F12)
2. Go to "Application" tab → "Local Storage"
3. Copy the data
4. Save it in a text file

### To clear all data:
1. Go to **Admin** page
2. Scroll to bottom
3. Click **"Clear All Data"** (⚠️ This cannot be undone!)

---

## 📱 Device Compatibility

✅ **Works on:**
- Desktop computers (Windows, Mac, Linux)
- Laptops
- Tablets (iPad, Android tablets)
- Mobile phones (iOS, Android)

✅ **Browsers:**
- Google Chrome ⭐ (Recommended)
- Microsoft Edge
- Firefox
- Safari

---

## 🎤 Recording Feature

### How voice recording works:
1. Go to **Speaking** page
2. Click **"Start Recording"**
3. Browser will ask for microphone permission → Click "Allow"
4. Speak your answer
5. Click **"Stop Recording"**
6. Your recording is saved automatically
7. Play it back or delete it

**Note:** Recordings are saved in browser storage, so they're only available on the same computer/browser.

---

## ✨ Features

### ✅ Premium Features Included:
- 🎨 Glassmorphism design
- 🌈 Smooth gradient animations
- 📱 Fully responsive (mobile, tablet, desktop)
- 💾 Local data storage (no server needed)
- 🎤 Voice recording capability
- 📄 PDF upload and download
- 🎵 Audio player for listening practice
- ✍️ Text editor with word counter
- 📊 Progress tracking dashboard
- 🎯 Clean, professional UI

### 📋 All Pages:
1. **Home** - Welcome page with course overview
2. **Dashboard** - Student progress and statistics
3. **Reading** - Reading passages with questions
4. **Listening** - Audio materials with exercises
5. **Writing** - Task 1 and Task 2 practice
6. **Speaking** - All 3 parts with recording
7. **Admin** - Content management panel

---

## 🔧 Troubleshooting

### Problem: Audio won't play
**Solution:** Make sure the audio file is MP3 or WAV format, and the URL is a direct download link

### Problem: PDF won't download
**Solution:** Some browsers block automatic downloads. Allow popups for this site

### Problem: Recording doesn't work
**Solution:** 
1. Check microphone permissions in browser settings
2. Use HTTPS or localhost (some browsers require secure connection)
3. Try Chrome browser (best compatibility)

### Problem: Data disappeared
**Solution:** 
- Don't clear browser cache/cookies
- Data is browser-specific (Chrome data won't show in Firefox)
- Use the same browser where you added content

### Problem: Slow performance
**Solution:** 
- Don't upload very large files (keep PDFs under 10MB)
- Don't save too many recordings (browser storage is limited)
- Clear old data regularly

---

## 📝 Tips for Best Experience

1. **Use Google Chrome** for best compatibility
2. **Don't clear browser cache** or you'll lose all data
3. **Backup important content** by copying text
4. **Keep files reasonable size** (PDFs under 10MB, audio under 20MB)
5. **Test on mobile** to ensure content displays well
6. **Use the Admin page from a computer** (easier to upload files)

---

## 🎓 For Teachers/Tutors

This platform is perfect for:
- Creating a personal IELTS course
- Sharing materials with students
- Building a portfolio website
- Running a small tutoring business

**To share with students:**
1. Upload your website to a hosting service (GitHub Pages, Netlify, Vercel - all free!)
2. Share the link with students
3. Students can access materials from any device
4. Each student's data is saved on their own device

---

## 🌐 How to Publish Online (Free)

### Option 1: GitHub Pages (Recommended)
1. Create a GitHub account
2. Create a new repository
3. Upload `index.html`
4. Go to Settings → Pages
5. Select main branch → Save
6. Your site will be live at `username.github.io/repository-name`

### Option 2: Netlify
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop your `index.html` file
3. Get instant live website
4. Free SSL certificate included

### Option 3: Vercel
1. Go to [vercel.com](https://vercel.com)
2. Import your project
3. Deploy with one click
4. Free custom domain available

---

## 🎨 Design Credits

- **Fonts**: Google Fonts (Inter & Poppins)
- **Icons**: Font Awesome
- **CSS Framework**: Tailwind CSS
- **Design Style**: Glassmorphism, Modern Gradients
- **Color Scheme**: Purple/Blue Premium Theme

---

## 📞 Support

For questions or issues:
- Review this README file
- Check the code comments
- Test in Google Chrome first
- Make sure JavaScript is enabled

---

## 📄 License

This is a custom project created for personal use. Feel free to modify and use it for your IELTS teaching/learning needs.

---

## 🙏 Credits

**Created by: Shair Islam**

**Facebook:** [Shair Islam](https://www.facebook.com/share/1JgLnEPVzA/?mibextid=wwXIfr)

---

## 🎉 Final Notes

This platform is built with **beginner-friendly code**:
- ✅ No complicated frameworks
- ✅ No server required
- ✅ Everything in one file
- ✅ Easy to understand
- ✅ Well commented
- ✅ Easy to customize

**Enjoy your premium IELTS preparation platform! 🚀**

Good luck with your IELTS journey! 📚✨
