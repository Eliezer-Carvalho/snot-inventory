<div align = center> 
  <h1> snot-inventory </h1>
  <h3> A Progressive Web Application (PWA) designed to streamline asset inventory </h3>
</div>

<p align = "center">
  <img src = "https://img.shields.io/github/v/release/Eliezer-Carvalho/snot-inventory?style=flat-square">
  <img src = "https://img.shields.io/badge/IOS · Android · Desktop -1DA17F?style=flat-square">
  <img src = "https://img.shields.io/github/repo-size/Eliezer-Carvalho/snot-inventory?style=flat-square">
</p>

https://github.com/user-attachments/assets/e9b4bd20-c49d-47f1-94a9-03d62a682719


<h3> Overview </h3>
In companies with critical infrastructures, it's crucial to ensure a strict and up-to-date registration of all assets. Traditionally, this process is done through files and spreadsheets, making it hard to centralize, update, and manage the information.

This Progressive Web Application (PWA) was created to modernize this process, providing a centralized platform that makes it easier to simplify, digitize, and optimize asset registration and management.
<hr>



<h3> Features </h3>

1. Local database that allows you to manage asset information, enabling the addition, updating, and deletion of records.
2. Database to CSV - Ability to convert the database to a simple CSV file that can be easily read and imported into other databases.
3. Totally offline. No matter the place or time, the app works on any device whether you're online or not.
<hr>



<h3> Architecture </h3>

<p align = "center">  <img width = "1000" height = "700" src = "imgs\Snot Inventário V1.drawio.png">  </p>
<hr>



<h3> Project Tree </h3>

```text
snot-inventory/
├── .github/
├── imgs/
│
├── pwa/
│   ├── src/
│       ├── components/
│           ├── Button_Save/
│               ├── Button.jsx
│               └── Button.css
│           └── Front_Page/
│               ├── FrontPage.jsx
│               └── FrontPage.css
│           └── Inputs/
│               ├── Input.jsx
│               └── Input.css
│           └── Inputs_Table/
│               ├── Inputs_Table.jsx
│               └── Inputs_Table.css
│       └── hooks/
│           ├── database.js
│       └── pages/
│           ├── FrontPage.jsx
│           └── FrontPage.css
│       └── services/
│           ├── database_add.jsx
│           └── database_clear.jsx
│           └── database_to_csv.jsx
│       └── main.jsx
│
│   └── index.html
│   └── vite.config.js
│
└── README.md
```
<hr>



<h3> Usage </h3>

<h4> Git Clone </h4>

Anyone can copy or modify the code.

```cmd
git clone https://github.com/Eliezer-Carvalho/snot-inventory.git 
cd snot-inventory
cd pwa
npm ci
npm run dev
```

<h4> Docker Hub </h4>

<a href = "https://hub.docker.com/repository/docker/eliezer12/snot-inventory/general"> eliezer12/snot-inventory </a>
<hr>