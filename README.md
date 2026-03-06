# Static Hollow — Band Website
## BTEC Level 3 IT | Unit 6: Website Development | Scenario 1 - Local Band

---

## Project Structure

```
band-website/
├── index.html          ← Home page (news, gigs, social links)
├── members.html        ← Band members profiles
├── music.html          ← Timeline, lyrics, audio, streaming links
├── contact.html        ← Newsletter sign-up + booking enquiry form
│
├── css/
│   └── style.css       ← All styles (shared across all pages)
│
├── js/
│   └── script.js       ← Shared JavaScript (nav, validation, accordion)
│
├── images/
│   ├── band-hero.jpg           ← Hero background (home page)
│   ├── band-news.jpg           ← News section image
│   ├── band-performance.jpg    ← Second news item image
│   ├── member-alex.jpg         ← Alex Rivera profile photo
│   ├── member-jamie.jpg        ← Jamie Chen profile photo
│   ├── member-sam.jpg          ← Sam Okafor profile photo
│   └── member-jordan.jpg       ← Jordan Mills profile photo
│
└── audio/
    └── preview-track.mp3       ← Audio preview (music page)
```

---

## How to Use

1. **Open in browser:** Double-click `index.html` to open in your default browser.
   All pages work without a web server.

2. **Replace placeholder images:** The images in the `images/` folder are 
   placeholder files. Replace them with actual band photos using the same 
   filenames (or update the `src` attributes in the HTML files).

3. **Replace the audio file:** Replace `audio/preview-track.mp3` with a real
   MP3 file of the same name.

4. **Update social media links:** In each HTML file, find the social media `<a>` 
   tags and replace `#` or the placeholder URLs with the band's real profile URLs.

5. **Update content:** Edit the HTML files to change the band name, member 
   biographies, gig dates, lyrics, and any other content.

---

## Technologies Used

| Technology         | Purpose                                    |
|--------------------|--------------------------------------------|
| HTML5              | Page structure and semantic markup         |
| CSS3               | Styling, Flexbox/Grid layout, responsive   |
| JavaScript (ES6)   | Form validation, accordion, mobile nav     |
| Google Fonts       | Oswald + Lato typography (via CDN)         |
| Font Awesome 6     | Social media + decorative icons (via CDN)  |
| HTML5 Audio API    | Embedded music player on music.html        |

---

## Features

- **Fully responsive** — works on desktop, tablet, and mobile
- **Sticky navigation** with hamburger menu on mobile
- **Hero section** with parallax-style background image effect
- **Upcoming gigs** listed with dates, venues, badges, and ticket links
- **Band member cards** with photos, bios, and influence tags
- **Music timeline** showing the band's history
- **Lyrics accordion** — click to expand/collapse lyrics for each song
- **Streaming links** to Spotify, Apple Music, Bandcamp, and YouTube
- **HTML5 audio player** for a preview track
- **Newsletter sign-up form** with full JavaScript validation
- **Booking enquiry form** with full JavaScript validation
- **Form success messages** after submission
- **Social media links** (Facebook, Twitter/X, YouTube, Instagram) in footer of every page
- **Honeypot spam protection** on both forms
- **WCAG AA contrast** ratio compliant colour scheme

---

## Browser Compatibility

Tested and working in:
- Google Chrome (latest)
- Mozilla Firefox (latest)
- Microsoft Edge (latest)
- Safari (macOS/iOS latest)

---

## Student: Macauly Parsons
## Course: Pearson BTEC Level 3 National Foundation Diploma in IT
## Unit: Unit 6 — Website Development | Assignment A2
