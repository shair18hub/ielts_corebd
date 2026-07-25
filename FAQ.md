# IELTS Core - Frequently Asked Questions (FAQ)

Quick answers to common questions about IELTS Core.

---

## 📋 General Questions

### What is IELTS Core?
IELTS Core is a premium, professional IELTS preparation platform built entirely with HTML, CSS, and JavaScript. It's a complete learning management system for IELTS students that runs entirely in your browser.

### Is it really free?
Yes! 100% free. No hidden costs, no subscriptions, no ads. The entire platform is open and free to use.

### Do I need to install anything?
No. Just download the `index.html` file and open it in any modern web browser (Chrome, Firefox, Edge, Safari).

### Does it work offline?
After the first load, most features work offline. However, it needs internet for:
- Loading CDN resources (Tailwind CSS, Font Awesome, Google Fonts)
- Playing external audio URLs
- First-time load

### What browsers are supported?
- ✅ Google Chrome (Recommended)
- ✅ Mozilla Firefox
- ✅ Microsoft Edge
- ⚠️ Safari (Some limitations)
- ✅ Opera
- ✅ Brave

---

## 💾 Data & Storage

### Where is my data stored?
All data is stored in your browser's LocalStorage. Nothing is sent to any server. Everything stays on your computer.

### Will my data be lost if I close the browser?
No. LocalStorage persists even after closing the browser. Your data remains until you manually clear it or clear browser data.

### Can I access my data on different devices?
No. LocalStorage is browser and device-specific. Data added on Chrome on your laptop won't appear on your phone or in Firefox.

### How much data can I store?
Browser LocalStorage typically allows 5-10MB per domain. This is enough for:
- 50+ reading passages
- 30+ listening exercises (using URLs)
- 100+ writing tasks
- Unlimited questions
- 10-20 voice recordings

### How do I backup my data?
**Method 1 (Simple):**
- Copy your text to external files
- Save PDFs separately
- Screenshot important content

**Method 2 (Advanced):**
- Press F12 → Console
- Type: `localStorage`
- Copy all data
- Save to text file

### Can I export my data?
Currently, the platform doesn't have a built-in export feature. However, you can:
- Copy text manually
- Download PDFs you uploaded
- Use browser developer tools to access raw data

---

## 📁 File Uploads

### What file types are supported?

**PDFs:**
- `.pdf` files only
- Recommended max size: 10MB

**Audio:**
- `.mp3` files (recommended)
- `.wav` files
- Recommended max size: 20MB

**Not supported:**
- Word documents (.doc, .docx)
- PowerPoint (.ppt, .pptx)
- Videos (.mp4, .avi)
- Images (.jpg, .png)

### Why won't my PDF upload?
Common reasons:
- File too large (>10MB)
- Not actually a PDF file
- Corrupted file
- Browser storage full

**Solution:** Compress the PDF using [smallpdf.com](https://smallpdf.com)

### Why won't my audio play?
Common reasons:
- Unsupported format (use MP3)
- File too large
- Wrong URL (must be direct link)
- Browser doesn't support format

**Solution:** Convert to MP3 using [cloudconvert.com](https://cloudconvert.com)

### Can I upload videos?
No. The platform is designed for audio and PDF files only. Videos would exceed browser storage limits.

### How do I add audio from YouTube?
1. Download the YouTube audio using a converter
2. Convert to MP3
3. Upload to Google Drive
4. Get shareable link
5. Use that link in Admin panel

---

## 🎤 Recording Features

### Voice recording doesn't work. Why?
Common reasons:
1. **Microphone permission denied** - Check browser settings
2. **No microphone connected** - Plug in or enable microphone
3. **HTTPS required** - Recording needs secure connection (use online hosting)
4. **Browser doesn't support it** - Update browser or use Chrome

### How do I enable microphone permission?
**Chrome:**
1. Click lock icon in address bar
2. Find "Microphone"
3. Select "Allow"
4. Refresh page

**Firefox:**
1. Click shield icon
2. Disable tracking protection for this site
3. Reload page
4. Allow microphone when prompted

### Where are my recordings saved?
Recordings are saved in browser LocalStorage as base64-encoded audio data.

### Can I download my recordings?
The current version doesn't have a download feature, but you can:
1. Play and record using system audio recorder
2. Or modify the code to add download functionality

### How long can I record?
There's no hard limit, but keep recordings reasonable:
- IELTS Part 1: 4-5 minutes
- IELTS Part 2: 2-3 minutes
- IELTS Part 3: 4-5 minutes

Longer recordings use more storage.

---

## 🔧 Technical Questions

### Do I need a server?
No! The platform runs entirely in your browser. No server, no database, no backend required.

### Can I use it without internet?
After first load, yes (mostly). But you need internet for:
- CDN resources (Tailwind, Font Awesome, fonts)
- External audio URLs
- Updates

### Why use LocalStorage instead of a database?
Benefits:
- ✅ No server costs
- ✅ No hosting needed
- ✅ Works offline
- ✅ Completely private
- ✅ No setup required
- ✅ Instant access

Drawbacks:
- ❌ Limited to one device
- ❌ Limited storage (5-10MB)
- ❌ Can be cleared by user
- ❌ Not shareable across devices

### Can I connect it to a database?
Yes, but it requires programming knowledge. You would need to:
1. Set up a backend (Node.js, PHP, etc.)
2. Create a database (MySQL, MongoDB)
3. Modify the JavaScript to use API calls
4. Host on a server

This is beyond the scope of the basic platform.

### Is my data secure?
**Privacy:** ✅ Yes, data never leaves your browser
**Encryption:** ❌ No, LocalStorage is not encrypted
**Recommendation:** Don't store sensitive personal information

---

## 📱 Mobile & Responsiveness

### Does it work on phones?
Yes! The platform is fully responsive and works on:
- 📱 iPhones
- 📱 Android phones
- 📱 iPads
- 📱 Android tablets

### Some buttons are hard to click on mobile. Why?
This can happen on very small screens. Solutions:
- Rotate to landscape mode
- Zoom in slightly
- Use a tablet for admin tasks
- Manage content on computer, access on phone

### Can students use it on mobile?
Yes! Students can:
- Read passages
- Listen to audio
- View questions
- Practice writing
- Record speaking (with permission)

**Recommendation:** Admin tasks (uploading) are easier on computer.

---

## 🎓 Usage Questions

### Who is this for?
- **IELTS Students** - Self-study and practice
- **IELTS Teachers** - Share materials with students
- **Tutors** - Organize your resources
- **IELTS Centers** - Provide online materials
- **Content Creators** - Build IELTS website

### Can multiple students use it?
On the same computer: Yes, but they'll share the same data.

Each with their own device: Yes, each device has its own data.

**For multiple students on same device:**
Use different browser profiles or different browsers.

### How do I share it with students?
**Option 1:** Deploy online (see DEPLOYMENT_GUIDE.md)
- Upload to GitHub Pages
- Share the URL
- Students access from their devices

**Option 2:** Share the file
- Send index.html via email/WhatsApp
- Students open on their devices
- Each has their own copy

### Can I sell courses using this platform?
The platform itself is free. You can:
- ✅ Use it for your paid courses
- ✅ Add your own materials
- ✅ Customize branding
- ✅ Host online for students

However:
- Share the platform itself for free (don't sell the code)
- Your content/teaching can be paid

---

## 🎨 Customization

### Can I change the colors?
Yes! See CUSTOMIZATION_GUIDE.md for detailed instructions.

### Can I add my logo?
Yes! Replace the graduation cap icon with your logo image.

### Can I remove the "Created by Shair Islam" footer?
You can customize it to include both:
- Original: "Created by Shair Islam"
- You: "Modified by [Your Name]"

**Respectful attribution is appreciated!**

### Can I change the name from "IELTS Core"?
Yes! Change all instances of "IELTS Core" to your preferred name.

### Can I add new pages?
Yes! Add new sections following the existing pattern. See TECHNICAL_DOCUMENTATION.md for guidance.

---

## 🌐 Deployment & Hosting

### How do I put it online?
See the complete DEPLOYMENT_GUIDE.md for step-by-step instructions for:
- GitHub Pages (recommended)
- Netlify
- Vercel
- Other options

### Is hosting free?
Yes! Multiple free hosting options:
- GitHub Pages: Free forever
- Netlify: Free tier (generous)
- Vercel: Free tier
- Cloudflare Pages: Free

### Do I need a custom domain?
No. Free hosting provides URLs like:
- `username.github.io/ielts-core`
- `ielts-core.netlify.app`

But you can buy a custom domain ($8-12/year) if you want.

### Will it work on free hosting?
Yes! This is a static website, so free hosting is perfect. No server-side code, no database needed.

---

## ❓ Common Problems

### I added content but it doesn't show
Solutions:
1. Refresh the page (F5)
2. Check you added it via Admin panel
3. Navigate to the correct page (Reading/Listening, etc.)
4. Check browser console for errors (F12)

### Everything disappeared after closing browser
Possible causes:
1. **Incognito/Private mode** - Data clears on close
2. **Browser cleared data** - Check settings
3. **Different browser** - Each browser has separate storage
4. **Browser update** - Rare, but can happen

**Prevention:** Don't use private mode for admin tasks

### Buttons don't work
Solutions:
1. Refresh the page
2. Check JavaScript is enabled
3. Try different browser
4. Clear cache and reload
5. Check browser console for errors

### Page is blank
Solutions:
1. Check JavaScript is enabled
2. Wait for page to load fully
3. Check internet connection (for CDN resources)
4. Try different browser
5. Re-download the file

---

## 💡 Best Practices

### For Teachers:
1. ✅ Manage content from computer
2. ✅ Deploy online for students
3. ✅ Test materials before sharing
4. ✅ Keep backups of important content
5. ✅ Use consistent naming for materials
6. ✅ Add clear instructions in questions

### For Students:
1. ✅ Use same browser/device consistently
2. ✅ Don't clear browser data
3. ✅ Practice regularly
4. ✅ Save writing drafts frequently
5. ✅ Use headphones for listening
6. ✅ Find quiet place for recording

### For Content Managers:
1. ✅ Compress large files before upload
2. ✅ Use descriptive titles
3. ✅ Test PDFs before uploading
4. ✅ Verify audio plays correctly
5. ✅ Write clear questions
6. ✅ Provide complete answer keys

---

## 🔄 Updates & Maintenance

### Will it be updated?
The current version is complete and functional. Future updates would be released separately.

### How do I update to new version?
If a new version is released:
1. Backup your current data
2. Download new index.html
3. Transfer your content
4. Test everything works

### Can I modify the code?
Yes! The code is open for modification. Just keep a backup of the original.

### Where can I get help?
Resources:
1. Read README.md
2. Check TROUBLESHOOTING.md
3. Review TECHNICAL_DOCUMENTATION.md
4. Check browser console for errors
5. Test in Google Chrome

---

## 🎯 Feature Requests

### Can you add [feature]?
The current version is complete as designed. However, you can:
1. Modify it yourself (see TECHNICAL_DOCUMENTATION.md)
2. Hire a developer to customize it
3. Suggest features for future versions

### Popular feature requests:
- ❓ User authentication → Would require backend
- ❓ Cloud sync → Would require server
- ❓ Mobile app → Currently web-only
- ❓ Automated scoring → Would require AI integration
- ❓ Video support → Storage limitations

### Can I contribute?
If this becomes an open-source project, yes! For now, feel free to:
- Share improvements
- Report bugs
- Suggest features
- Share success stories

---

## 📊 Performance

### Is it fast?
Yes! Performance metrics:
- **Load time:** < 2 seconds (good connection)
- **Page switches:** Instant
- **File uploads:** Depends on file size
- **Recording:** Real-time

### What slows it down?
- Large file uploads (>10MB)
- Too many recordings saved
- Very old browser
- Slow computer

### How to improve performance?
1. Delete old recordings
2. Remove unused materials
3. Compress large files
4. Use modern browser
5. Keep storage under 5MB

---

## 🌟 Success Stories

### Can I use this professionally?
Absolutely! Use cases:
- 💼 IELTS coaching centers
- 👨‍🏫 Private tutors
- 🏫 Language schools
- 📚 Self-study students
- 🎓 University prep courses

### Has it been tested?
Yes, the platform is production-ready:
- ✅ All features tested
- ✅ Mobile responsive verified
- ✅ Cross-browser compatible
- ✅ LocalStorage reliable
- ✅ Well documented

---

## 📞 Contact & Support

### How do I contact the creator?
**Creator:** Shair Islam
**Facebook:** [Profile Link](https://www.facebook.com/share/1JgLnEPVzA/?mibextid=wwXIfr)

### Is there a community?
Currently no official community, but you can:
- Connect on Facebook
- Share your experience
- Help other users

### Can I hire you for customization?
Contact Shair Islam via Facebook for custom development requests.

---

## 🎓 Learning More

### I want to learn web development. Where to start?
Resources:
- [freeCodeCamp.org](https://freecodecamp.org)
- [W3Schools.com](https://w3schools.com)
- [MDN Web Docs](https://developer.mozilla.org)
- [YouTube tutorials](https://youtube.com)

### How was this built?
Technologies:
- HTML5 for structure
- CSS3 for styling
- Vanilla JavaScript for functionality
- LocalStorage for data
- No frameworks or libraries (except Tailwind CSS)

---

## ✨ Final Tips

### Quick wins:
1. ✅ Start with sample data (SAMPLE_DATA.js)
2. ✅ Test all features before adding real content
3. ✅ Use Chrome for best compatibility
4. ✅ Keep backups
5. ✅ Read documentation

### Common mistakes to avoid:
1. ❌ Using incognito mode for admin tasks
2. ❌ Clearing browser data
3. ❌ Uploading very large files
4. ❌ Not testing before sharing with students
5. ❌ Switching browsers frequently

---

## 🎉 You're Ready!

If you've read this far, you know everything you need to successfully use IELTS Core!

**Next steps:**
1. Open index.html
2. Explore all pages
3. Add some content
4. Start practicing
5. Share with students

**Good luck with your IELTS journey! 🚀**

---

**Still have questions?**
Check the other documentation files:
- README.md
- QUICK_START_GUIDE.txt
- TECHNICAL_DOCUMENTATION.md
- TROUBLESHOOTING.md
- DEPLOYMENT_GUIDE.md
- CUSTOMIZATION_GUIDE.md

---

Created by Shair Islam
IELTS Core - Premium IELTS Preparation Platform

*Last updated: 2024*
