# Dynamic Portfolio Website with Admin Panel

## About the Project

The Dynamic Portfolio Website is a web-based application developed using Node.js, Express.js, EJS, and MySQL. It includes a public portfolio website and an admin panel that allows the administrator to manage website content dynamically.

The website displays portfolio information such as profile details, skills, education, experience, services, projects, blogs, testimonials, and contact information.

## Features

### Public Website
- Home Page
- About Me
- Skills
- Education
- Experience
- Services
- Portfolio / Projects
- Blogs
- Testimonials
- Contact Page

### Admin Panel
- Admin Login
- Dashboard
- Manage About Section
- Manage Skills
- Manage Education
- Manage Experience
- Manage Services
- Manage Portfolio Projects
- Manage Blogs
- Manage Testimonials
- Manage Contact Enquiries
- Website Settings
- Add, Update and Manage Website Content

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Bootstrap
- Node.js
- Express.js
- EJS
- MySQL

## Project Structure

```text
dynamic-portfolio-website/
│
├── public/
│   ├── admin/
│   ├── website/
│   └── uploads/
│
├── routes/
│   ├── admin.js
│   └── website.js
│
├── views/
│   ├── admin/
│   └── website/
│
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Snehalthombare12/dynamic-portfolio-website.git
```

### 2. Open the Project Folder

```bash
cd dynamic-portfolio-website
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Database Setup

- Install and open MySQL Workbench.
- Create a MySQL database.
- Import the SQL file provided in the project.
- Configure the database connection in the project.

### 5. Run the Project

```bash
node server.js
```

### 6. Open in Browser

```text
http://localhost:3000
```

Admin Panel:

```text
http://localhost:3000/admin
```

## Project Purpose

This project was developed to practice full-stack web development, database connectivity, dynamic content management, CRUD operations, routing, and the development of an admin panel using Node.js and Express.js.

## Author

**Snehal Thombare**

GitHub: [Snehalthombare12](https://github.com/Snehalthombare12)
ाठव. मग पुढचा step आपण करू — **repository मधून unnecessary files काढून `.gitignore` व्यवस्थित करू**, विशेषतः `node_modules` GitHub वर ठेवायचं नाही.
