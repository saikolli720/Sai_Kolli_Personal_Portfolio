

# Personal Portfolio – Soma Sai Ram Kolli

A modern and responsive personal portfolio website built using React, Tailwind CSS, and Vite.
This portfolio showcases my skills, projects, education, and contact information.

---

## Live Demo

Add your deployed link here after deployment
Example: [https://your-portfolio.vercel.app](https://your-portfolio.vercel.app)

---

## Features

* Modern UI with glassmorphism design
* Smooth animations and transitions
* Fully responsive (mobile and desktop)
* Skills, Projects, Experience sections
* Education section with academic details
* Download CV option
* Contact form with EmailJS integration

---

## Tech Stack

* React.js
* Tailwind CSS
* Vite
* EmailJS (for contact form)
* Lucide Icons

---

## Project Structure

```
src/
│
├── components/        # Reusable components
├── sections/          # Page sections (Hero, About, Contact, etc.)
├── assets/            # Images and logos
├── App.jsx
└── main.jsx
```

---

## Installation and Setup

### 1. Clone the repository

```
git clone https://github.com/YOUR_USERNAME/portfolio.git
cd portfolio
```

---

### 2. Install dependencies

```
npm install
```

---

### 3. Run the project

```
npm run dev
```

Open in browser:

```
http://localhost:5173
```

---

## Contact Form Setup (EmailJS)

### Step 1: Create account

[https://www.emailjs.com](https://www.emailjs.com)

### Step 2: Create

* Service ID
* Template ID
* Public Key

---

### Step 3: Install package

```
npm install @emailjs/browser
```

---

### Step 4: Configure in Contact.jsx

Replace the following values:

```
YOUR_SERVICE_ID
YOUR_TEMPLATE_ID
YOUR_PUBLIC_KEY
```

---

## Resume Setup

Place your resume file in:

```
public/Sai_Resume.pdf
```

Update button:

```
<a href="/Sai_Resume.pdf" target="_blank">
```

---

## Deployment

### Deploy using Vercel

1. Push code to GitHub
2. Go to [https://vercel.com](https://vercel.com)
3. Import your repository
4. Click Deploy

---

### Output

You will get a live link like:

```
https://your-portfolio.vercel.app
```

---

## Future Improvements

* Add detailed project pages
* Add GitHub statistics
* Improve animations
* Add custom domain

---

## Author

Soma Sai Ram Kolli
Email: [saikolli720@gmail.com](mailto:saikolli720@gmail.com)
LinkedIn: [https://linkedin.com/in/kolli-soma-sairam](https://linkedin.com/in/kolli-soma-sairam)
GitHub: [https://github.com/saikolli720](https://github.com/saikolli720)

---

## License

This project is open source and available for use.

---

