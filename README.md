# INFR-3120U Assignment 3
Fazal Naqvi 100975935

the github repo: https://github.com/fazalnaqvi/FitLog

the live site (Render): https://fitlog-pr62.onrender.com/

written using VS code


For this Assignment I decieded to do a workout tracker called FitLog.

In this app you can log a workout and its details such as exercise, its category, the date of workout , how many minutes, reps, and weight.
You can edit and delete a workout.

It uses NodeJS, ExpressJS, MongoDB Atlas with Mongoose, and EJS templating.


the app is set up similarly to the WebProject (server.js, config, routes, models, views, public)

- Splash / home page: views/index.ejs
- Shared header and footer: views/partials/header.ejs, main_nav.ejs and footer.ejs. every page includes them
- Public page with all the documents: /workouts (views/Workouts/list.ejs). it shows every workout from the "workouts" collection 
- Create: /workouts/add (views/Workouts/add.ejs)
- Read: /workouts
- Update: /workouts/edit/:id (views/Workouts/edit.ejs)
- Delete: /workouts/delete/:id. before it deletes, a confirm message pops up asking "Are you sure you want to delete this workout?". if you press cancel nothing gets deleted. this is in public/Script/app.js
- Routes / controller: routes/index.js and routes/workout.js
- Model: models/workout.js

the project plan is in projectplan.pdfs

the database is on MongoDB Atlas (I followed the MongoDB Cloud Deployment pdf from the course). the database is called FitLog and the collection is called workouts

the connection string with the username and password is in a .env file as MONGO_URI and .env is in the .gitignore so it dosent go on github

to run it on computer:

go onto the terminal
- npm install
- copy .env.example to .env and put your own MongoDB Atlas connection string in it
- npm start
- go to http://localhost:3000


Bootstrap 5 (https://getbootstrap.com) is used for the layout, navbar, forms, table and buttons, and Font Awesome (https://fontawesome.com) for a few icons. both are referenced in views/partials/header.ejs

the custom CSS is in public/Content/app.css. 

the colors used are:
Dark teal (#1F5F6B) for the navbar, table header, buttons and footer
Light grey (#F4F6F8) for the page background
White for the welcome box on the home page and the table

Most of the code follows the in class WebProject from the lectures, like server.js, the config/app.js setup, the mongoose connection, the model and router pattern and the IIFE in app.js for the delete confirm.

I used My assigment 1 CSS and the in class Webproject as a reference 

the packages used are: express, mongoose, ejs, dotenv, bootstrap, @fortawesome/fontawesome-free, morgan, cookie-parser, http-errors and debug
dotenv is the only new one from class. 
