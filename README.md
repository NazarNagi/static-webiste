# Project files Structure 
/my-personal-site/
├── .env                  # Private keys & Database credentials (DO NOT COMMIT)
├── .gitignore            # Tells Git which files/folders to ignore
├── package.json          # Project metadata and dependencies
├── README.md             # Documentation for your project
│
├── config/               # Database and environment configurations
│   ├── db.js             # [Database connection logic](https://mongoosejs.com)
│   └── passport.js       # Authentication strategy settings
│
├── src/                  # Main source code directory
│   ├── app.js            # Entry point for the server/application
│   │
│   ├── controllers/      # Logic for handling requests
│   │   ├── userController.js
│   │   └── projectController.js
│   │
│   ├── models/           # [Data schemas](https://www.mongodb.com) (Database tables)
│   │   ├── User.js
│   │   └── Project.js
│   │
│   ├── routes/           # URL definitions
│   │   ├── authRoutes.js
│   │   └── apiRoutes.js
│   │
│   ├── middleware/       # Custom functions (e.g., [auth checkers](https://expressjs.com))
│   │   └── authMiddleware.js
│   │
│   └── utils/            # Helper functions/Common utilities
│       └── errorHandler.js
│
├── views/                # [Template engine files](https://ejs.co) (if using SSR)
│   ├── layouts/
│   └── partials/         # Reusable components like header/footer
│
├── public/               # Static assets served to the client
│   ├── css/
│   ├── js/
│   └── uploads/          # User-uploaded images/files
│
└── tests/                # [Unit and integration tests](https://jestjs.io)
    └── project.test.js

# Possible URL : https://nazarnagi.me

# Knowledge about this structure
#Based on what this structure ?
    -Industry-Standard Architecture 
    -Keep the logic secure & and the code scalable 

# About project:
## Why? 
    -The project is a personal website is a coop training project to practice web development first before dive into the actual working 
        enviormnet of development.



# Technology used in this project:
## Front-end:
1. HTML
2. CSS
3. JS



