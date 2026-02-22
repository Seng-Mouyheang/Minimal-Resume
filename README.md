## 📄 Minimal Resume Web Application
A minimal resume web application that displays my professional profile, skills, and experience using Handlebars templating features.
The application demonstrates advanced Handlebars implementation with:
  - Template rendering with dynamic context data
  - Reusable view partials
  - Section-based organization
  - Handlebars helper function

This project was created as part of a university assignment and focuses on building an Express.js application utilizing Handlebars' full feature set as the view engine.

### 🛠️ Development Tools:
HTML / CSS / Node.js / Express.js / Handlebars (HBS) / VS Code

### 📚 Course Information
Course: INF653 – Backend Web Development  
Assignment: Homework 6 – Minimal Resume

### 🎯 Objective
The objective of this assignment is to build a resume application that demonstrates proficiency with Handlebars templating by implementing:
- Handlerbar render context
- View partials for reusable components (header & footer)
- Section blocks for content organization
- Handlebar helper function:
    - `each` loops for iterating through array items

### 🧭 Routes Configuration
The application includes the following routes:

    / – Home page
    /about – About page
    /skill – Technology stack page
    /project – Project page
    /contact – Contact page

Each route:

    - Returns an HTTP 200 status code
    - Renders an appropriate Handlebars view
