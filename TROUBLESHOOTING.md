# IELTS Core - Troubleshooting Guide

Common issues and their solutions for the IELTS Core platform.

---

## Table of Contents
1. [Website Won't Open](#website-wont-open)
2. [Audio Issues](#audio-issues)
3. [Recording Problems](#recording-problems)
4. [Data Not Saving](#data-not-saving)
5. [PDF Upload Issues](#pdf-upload-issues)
6. [Mobile/Responsive Issues](#mobileresponsive-issues)
7. [Navigation Problems](#navigation-problems)
8. [Performance Issues](#performance-issues)

---

## Website Won't Open

### Problem: Double-clicking index.html does nothing

**Solution 1:**
- Right-click on `index.html`
- Select "Open with"
- Choose your web browser (Chrome, Firefox, Edge)

**Solution 2:**
- Open your browser first
- Drag and drop `index.html` into the browser window

**Solution 3:**
- Open browser
- Press `Ctrl+O` (Windows) or `Cmd+O` (Mac)
- Navigate to and select `index.html`

### Problem: Blank white page appears

**Possible Causes:**
1. JavaScript is disabled in browser
2. File is corrupted
3. Browser compatibility issue

**Solutions:**

**Check JavaScript:**
- Chrome: Settings → Privacy and Security → Site Settings → JavaScript → Allowed
- Firefox: about:config → search for "javascript.enabled" → set to true

**Try Different Browser:**
- Test in Google Chrome (recommended)
- Try Firefox or Edge as alternatives

**Re-download File:**
- Download a fresh copy of index.html
- Make sure download completed fully

---

## Audio Issues

### Problem: Audio files won't play

**Cause 1: Unsupported format**

**Solution:**
- Use MP3 or WAV format only
- Convert other formats using free tools:
  - Online: cloudconvert.com
  - Software: Audacity (free)

**Cause 2: File path incorrect**

**Solution:**
- If using uploaded file: File should be converted to base64 automatically
- If using URL: Make sure URL is direct link to MP3 file
- Test URL by opening it in new browser tab - should download/play

**Cause 3: File too large**

**Solution:**
- Keep audio files under 20MB
- Compress large files using:
  - Online: youcompress.com
  - Software: Audacity (reduce bitrate to 128kbps)

### Problem: Audio plays but no sound

**Solutions:**
- Check device volume
- Check browser is not muted (right-click browser tab)
- Try headphones to test
- Check Windows/Mac volume mixer

### Problem: Audio uploaded but shows "No audio available"

**Solution:**
- Clear browser cache and reload
- Try uploading smaller file
- Use URL method instead of file upload
- Check browser console for errors (F12)

---

## Recording Problems

### Problem: "Microphone access denied" error

**Solution:**

**Chrome:**
1. Click the lock icon in address bar
2. Find "Microphone" permission
3. Change to "Allow"
4. Refresh page

**Firefox:**
1. Click shield icon in address bar
2. Turn off "Enhanced Tracking Protection" for this site
3. Refresh page
4. Allow microphone when prompted

**Safari:**
1. Safari → Preferences → Websites → Microphone
2. Set permission to "Allow"
3. Refresh page

### Problem: Recording button doesn't work

**Cause 1: No microphone detected**

**Solution:**
- Check microphone is connected
- Test microphone in other app (e.g., Voice Recorder)
- Restart browser
- Try different microphone

**Cause 2: Browser doesn't support MediaRecorder**

**Solution:**
- Update browser to latest version
- Use Google Chrome (best support)
- Check: caniuse.com/mediarecorder

**Cause 3: Security restrictions**

**Solution:**
- Recording requires HTTPS or localhost
- If file:// protocol: Some browsers block it
- Solution: Use local server (see below)

### Problem: Recording saves but won't play back

**Solution:**
- Clear some old recordings (storage limit)
- Check browser storage isn't full
- Try recording again with shorter duration
- Test in different browser

---

## Data Not Saving

### Problem: Added materials but they disappear after refresh

**Cause 1: LocalStorage disabled**

**Solution:**
- Check if cookies/localStorage enabled
- Chrome: Settings → Privacy → Cookies → Allow all cookies
- Firefox: Settings → Privacy → Standard mode

**Cause 2: Incognito/Private mode**

**Solution:**
- Exit private browsing mode
- Use normal browser window
- Incognito mode clears data on close

**Cause 3: Browser storage full**

**Solution:**
- Clear old recordings/drafts
- Use Admin panel → Clear All Data → Start fresh
- Keep total storage under 5MB

**Cause 4: Browser clearing data automatically**

**Solution:**
- Chrome: Settings → Privacy → Clear browsing data → Don't clear "Cookies and site data"
- Disable "Clear cookies and site data when you close browser"

### Problem: Save button clicked but nothing happens

**Solutions:**
- Open browser console (F12) → Check for errors
- Fill all required fields
- Try smaller content/files
- Refresh page and try again

---

## PDF Upload Issues

### Problem: PDF won't upload

**Cause 1: File too large**

**Solution:**
- Keep PDFs under 10MB
- Compress PDF using:
  - Online: smallpdf.com
  - Software: Adobe Acrobat

**Cause 2: Not a PDF file**

**Solution:**
- Make sure file extension is .pdf
- Convert other formats to PDF first
- Don't rename non-PDF files to .pdf

**Cause 3: Corrupted PDF**

**Solution:**
- Open PDF in another program first
- If it won't open, file is corrupted
- Find or create new PDF

### Problem: PDF uploads but won't download

**Solutions:**
- Allow popups for this site
- Chrome: Click popup icon in address bar → Always allow
- Try right-click → Save link as
- Check Downloads folder (may already be there)

---

## Mobile/Responsive Issues

### Problem: Website looks broken on phone

**Solutions:**
- Rotate phone to landscape mode
- Try zooming out (pinch gesture)
- Clear browser cache on mobile
- Update mobile browser
- Try different mobile browser

### Problem: Can't click buttons on mobile

**Solutions:**
- Tap precisely in center of button
- Increase zoom slightly
- Try landscape orientation
- Use Chrome mobile browser

### Problem: Text too small on phone

**Solutions:**
- Use pinch-to-zoom gesture
- Check phone's text size settings
- Rotate to landscape mode
- Consider using tablet or computer for admin tasks

---

## Navigation Problems

### Problem: Clicking menu items does nothing

**Cause 1: JavaScript error**

**Solution:**
- Press F12 → Check Console tab for errors
- Refresh page (Ctrl+R or Cmd+R)
- Clear cache and reload (Ctrl+Shift+R)

**Cause 2: Event handlers not loaded**

**Solution:**
- Wait for page to fully load
- Check internet connection (for CDN resources)
- Disable browser extensions that might interfere

### Problem: Stuck on one page, can't navigate away

**Solution:**
- Click browser back button
- Refresh page (F5)
- Close and reopen browser
- Clear browser cache

### Problem: Mobile menu won't open

**Solution:**
- Look for hamburger icon (≡) in top right
- Tap it to open menu
- If still not working, use landscape mode
- Try different mobile browser

---

## Performance Issues

### Problem: Website is slow or laggy

**Cause 1: Too much data stored**

**Solution:**
- Go to Admin page
- Delete old recordings
- Delete old drafts
- Keep storage under 5MB total

**Cause 2: Large files**

**Solution:**
- Compress PDFs and audio files
- Delete unused materials
- Don't upload videos (not supported)

**Cause 3: Old browser**

**Solution:**
- Update browser to latest version
- Use Google Chrome for best performance
- Close other browser tabs

**Cause 4: Computer resources**

**Solution:**
- Close other programs
- Restart computer
- Check RAM usage in Task Manager

### Problem: Page takes long to load

**Solutions:**
- Check internet connection (CDN resources need internet)
- Disable browser extensions
- Clear browser cache
- Try different browser

---

## Browser-Specific Issues

### Chrome

**Problem: "Aw, Snap!" error**
- Too much storage used → Clear data
- Update Chrome
- Disable extensions

**Problem: Won't play audio**
- Check Chrome is not muted (right-click tab)
- Settings → Site Settings → Media → Allow

### Firefox

**Problem: "Blocked by Content Policy"**
- Settings → Privacy → Standard mode
- Allow popups for this site

**Problem: Recording doesn't work**
- Update to Firefox 70+
- Check microphone permissions

### Safari

**Problem: Glassmorphism effects not showing**
- Update to Safari 14+
- Some effects limited on older versions

**Problem: MediaRecorder not supported**
- Update to latest Safari
- Consider using Chrome for recording feature

---

## Error Messages

### "Cannot read property of undefined"

**Meaning:** JavaScript trying to access data that doesn't exist

**Solutions:**
- Refresh page
- Clear all data and start fresh
- Check browser console for specific error
- Make sure you've added content before trying to view it

### "QuotaExceededError"

**Meaning:** Browser storage limit reached

**Solutions:**
- Delete old recordings
- Clear writing drafts
- Remove unused PDFs
- Use Admin → Clear All Data if needed

### "NotAllowedError: Permission denied"

**Meaning:** Browser blocked microphone access

**Solutions:**
- Check microphone permissions
- Allow permission when prompted
- Check system microphone settings
- Restart browser

---

## Common User Mistakes

### Mistake 1: Adding content in Reading page instead of Admin

**What happens:** Nothing saves

**Solution:** Always add content via Admin page, then view in respective pages

### Mistake 2: Uploading non-PDF files as PDF

**What happens:** File won't open

**Solution:** Only upload actual PDF files with .pdf extension

### Mistake 3: Clearing browser data

**What happens:** All content deleted

**Solution:** Never clear browser cookies/site data if you want to keep your content

### Mistake 4: Using different browsers

**What happens:** Content doesn't appear

**Solution:** Data is browser-specific. Always use same browser.

### Mistake 5: Expecting automatic cloud sync

**What happens:** Content doesn't appear on other devices

**Solution:** This is local storage only. Each device stores its own data.

---

## Developer Console Errors

### How to check errors:
1. Press F12 (Windows) or Cmd+Option+I (Mac)
2. Click "Console" tab
3. Look for red error messages

### Common errors and solutions:

**"Failed to load resource: net::ERR_FILE_NOT_FOUND"**
- File path incorrect
- Check all CDN links are working
- Needs internet connection

**"Uncaught TypeError: Cannot set property"**
- Element not found in HTML
- Check element IDs match JavaScript
- Make sure page fully loaded

**"SecurityError: The operation is insecure"**
- Recording needs secure context
- Use localhost or HTTPS
- Some features limited on file:// protocol

---

## How to Set Up Local Server (Advanced)

If recording doesn't work on file:// protocol:

### Method 1: VS Code Live Server
1. Install Visual Studio Code
2. Install "Live Server" extension
3. Right-click index.html → Open with Live Server
4. Website opens at http://localhost:5500

### Method 2: Python Simple Server
```bash
# Python 3
python -m http.server 8000

# Then open: http://localhost:8000
```

### Method 3: Node.js http-server
```bash
npm install -g http-server
http-server

# Then open: http://localhost:8080
```

---

## Data Recovery

### If you accidentally cleared data:

**Unfortunately:** LocalStorage data cannot be recovered once cleared

**Prevention:**
1. Don't click "Clear All Data" unless certain
2. Export important text to external files
3. Take screenshots of materials
4. Back up regularly

### How to backup data:
1. Open browser console (F12)
2. Type: `localStorage`
3. Copy all the data
4. Save in a text file
5. To restore: Paste back into console and execute

---

## Browser Compatibility Table

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Basic functionality | ✅ | ✅ | ✅ | ✅ |
| Audio playback | ✅ | ✅ | ✅ | ✅ |
| PDF download | ✅ | ✅ | ⚠️ | ✅ |
| Voice recording | ✅ | ✅ | ⚠️ | ✅ |
| Glassmorphism | ✅ | ✅ | ⚠️ | ✅ |
| LocalStorage | ✅ | ✅ | ✅ | ✅ |

✅ = Full support
⚠️ = Partial support or needs newer version

---

## Getting Help

### Self-help resources:
1. Read README.md thoroughly
2. Check QUICK_START_GUIDE.txt
3. Review TECHNICAL_DOCUMENTATION.md
4. Test in Google Chrome first
5. Try on different device

### Steps before reporting issue:
1. [ ] Tested in Google Chrome
2. [ ] Checked browser console for errors
3. [ ] Cleared cache and retried
4. [ ] Verified JavaScript is enabled
5. [ ] Tested with smaller file
6. [ ] Read this troubleshooting guide

### Information to provide when asking for help:
- Browser name and version
- Operating system
- Exact error message
- Steps to reproduce problem
- Screenshots of issue
- Console error messages (F12)

---

## Prevention Tips

✅ **Do:**
- Use Google Chrome for best compatibility
- Keep files under recommended sizes
- Backup important text regularly
- Use same browser consistently
- Clear old data periodically
- Test new content after adding

❌ **Don't:**
- Clear browser cookies/site data
- Use incognito/private mode for admin tasks
- Upload extremely large files
- Switch browsers frequently
- Close browser during file uploads
- Refresh page during recording

---

## Quick Fixes Checklist

If something isn't working, try these in order:

1. [ ] Refresh the page (F5)
2. [ ] Hard refresh (Ctrl+Shift+R)
3. [ ] Clear browser cache
4. [ ] Close and reopen browser
5. [ ] Restart computer
6. [ ] Try different browser
7. [ ] Check internet connection
8. [ ] Update browser to latest version
9. [ ] Disable browser extensions
10. [ ] Test in incognito mode (for testing only)

---

## Still Need Help?

If none of these solutions work:

1. Create a new backup of your data
2. Clear all data (Admin panel)
3. Refresh the page
4. Test with sample data (use SAMPLE_DATA.js)
5. If sample data works, issue is with your content
6. If sample data doesn't work, issue is with browser/system

---

**Remember:** This is a client-side web application. All data is stored locally in your browser. Keep backups of important content!

---

Created by Shair Islam
IELTS Core - Premium IELTS Preparation Platform
