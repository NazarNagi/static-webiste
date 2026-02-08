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
    -Often used in Node.js/Express or similar env
    -Keep the logic secure & and the code scalable 

#Why its work ? 
    -Security:
        The logic credintial (src and .env) are seperated from the pbulic that the browser can see.
    -Scalability:
        For futrue features simple just add new controller,model and Router without touch the app.js file
    -Maintainability:
        A standard practice on GitHub, making easer to work with team to understand the project.



# About project:
## Why? 
    -The project is a personal website is a coop training project to practice web development first before dive into the actual working 
        enviormnet of development.



# Technology used in this project:
## Front-end:
1. HTML
2. CSS
3. JS
## Back-end:
1. JS
2. PHP: Laravel framework 
3. SQL: Mysql 



# Requirement & Planning - The Blueprint:
    # Scenario:
        Im building my personal website project, that will save me projects include all the the project details as a
        project-item in the database .
        I should be able to add, update and delete  a project. 
        I should be able to control the visibliltiy of the project to be either draft or publish. 
        The website can add project from the gitHub repo and the details of the project will be integrated automatically with the repo info.
        The website should control the visiblility based on the repo visibility state if private save the project as draft until I approve it to be public otherwise the project should be public and get contious updates without touching the site .
        # Idea: 
            Can the website be connected with the github repo of the project to
                - View continous working process in github
                - Can the website get updates about the project from the updates in github 
            Can I build the website to add a new project in progress from a new github repo ?


