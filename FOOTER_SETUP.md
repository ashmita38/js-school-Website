# Footer Configuration Guide

## How to Update Social Media Links

The footer includes links to 4 social media platforms. You can easily customize them:

### 📝 Edit File: `frontend/components/Footer.js`

### 🔗 Social Media Links (Lines 55-103)

Replace the placeholder URLs with your actual social media pages:

```javascript
// Facebook
<a href="https://facebook.com/yourschool" 
   target="_blank" rel="noopener noreferrer">
```
**Replace with:** `https://facebook.com/VidyaShilpaAcademy`

```javascript
// Instagram
<a href="https://instagram.com/yourschool" 
   target="_blank" rel="noopener noreferrer">
```
**Replace with:** `https://instagram.com/vidyashilpaacademy`

```javascript
// YouTube
<a href="https://youtube.com/@yourschool" 
   target="_blank" rel="noopener noreferrer">
```
**Replace with:** `https://youtube.com/@VidyaShilpaAcademy`

```javascript
// Twitter/X
<a href="https://twitter.com/yourschool" 
   target="_blank" rel="noopener noreferrer">
```
**Replace with:** `https://twitter.com/vidyashilpa`

---

## 📍 Update Contact Information

Edit lines 39-51 in `Footer.js`:

```javascript
<li className={styles.contactItem}>
  <span className={styles.icon}>📍</span>
  <span>Your School Address</span>  // ← Change this
</li>
<li className={styles.contactItem}>
  <span className={styles.icon}>📞</span>
  <span>+977 XXX-XXXXXXX</span>  // ← Change this
</li>
<li className={styles.contactItem}>
  <span className={styles.icon}>✉️</span>
  <span>info@vidyashilpa.edu.np</span>  // ← Change this
</li>
```

---

## 🎨 Footer Features

✅ **4 Sections:**
1. School Info (name, tagline, description)
2. Quick Links (Home, About, Gallery, Contact)
3. Contact Info (address, phone, email)
4. Social Media (Facebook, Instagram, YouTube, Twitter)

✅ **Responsive Design:**
- Desktop: 4 columns
- Tablet: 2 columns
- Mobile: 1 column (stacked)

✅ **Interactive Elements:**
- Hover effects on links
- Social icons change color on hover
- Smooth transitions

✅ **Copyright:**
- Auto-updates year: © 2025 Vidya Shilpa Academy

---

## 🎯 To Remove a Social Media Link

If you don't use a platform, simply delete or comment out that link section in `Footer.js`.

Example - Remove Twitter:
```javascript
// Comment out or delete these lines (lines 95-103)
/*
<a href="https://twitter.com/yourschool" ...>
  ...
</a>
*/
```

---

## 🌐 Footer is Now Live!

The footer appears at the bottom of every page automatically.

**View it at:** http://localhost:3001
