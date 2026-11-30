// workout routes - this file does all the CRUD for workouts
let express = require('express');
let router = express.Router();

// connect my router with the workout model
let Workout = require('../models/workout');

//read operation
// GET /workouts, public page listing every workout (newest first)
router.get('/', async (req, res, next) => {
    try {
        // get every workout newest first
        const WorkoutList = await Workout.find().sort({ date: -1 });
        res.render('Workouts/list', {
            title: 'Workouts',
            WorkoutList: WorkoutList
        });
    }
    catch (err) {
        console.log(err);
        res.render('Workouts/list', {
            title: 'Workouts',
            WorkoutList: [],
            error: 'Error could not load workouts.'
        });
    }
});

//create operation
// GET /workouts/add, shows the empty form
router.get('/add', (req, res, next) => {
    res.render('Workouts/add', {
        title: 'Log a Workout'
    });
});

// POST /workouts/add, saves the new workout to mongodb
router.post('/add', async (req, res, next) => {
    try {
        // req.body is what the user typed in the form
        let newWorkout = Workout({
            "exercise": req.body.exercise,
            "category": req.body.category,
            "date": req.body.date,
            "duration": req.body.duration,
            "sets": req.body.sets,
            "reps": req.body.reps,
            "weight": req.body.weight,
            "notes": req.body.notes
        });
        await Workout.create(newWorkout);
        res.redirect('/workouts');
    }
    catch (err) {
        console.log(err);
        // show the form again with an error message
        res.render('Workouts/add', {
            title: 'Log a Workout',
            error: 'Could not save the workout. Please check all fields.'
        });
    }
});

//update operation
// GET /workouts/edit/:id, shows the form filled in with the workout
router.get('/edit/:id', async (req, res, next) => {
    try {
        //:id in the url is the workouts id from the database
        const workoutToEdit = await Workout.findById(req.params.id);
        res.render('Workouts/edit', {
            title: 'Edit Workout',
            workout: workoutToEdit
        });
    }
    catch (err) {
        console.log(err);
        next(err); // goes to the error page
    }
});

// POST /workouts/edit/:id, saves the changes
router.post('/edit/:id', async (req, res, next) => {
    try {
        let updatedWorkout = {
            "exercise": req.body.exercise,
            "category": req.body.category,
            "date": req.body.date,
            "duration": req.body.duration,
            "sets": req.body.sets,
            "reps": req.body.reps,
            "weight": req.body.weight,
            "notes": req.body.notes
        };
        // runValidators makes it check the model rules when editing too
        await Workout.findByIdAndUpdate(req.params.id, updatedWorkout, { runValidators: true });
        res.redirect('/workouts');
    }
    catch (err) {
        console.log(err);
        next(err); // goes to the error page
    }
});

//delete operation
// GET /workouts/delete/:id, the are you sure popup is in public/Script/app.js
router.get('/delete/:id', async (req, res, next) => {
    try {
        await Workout.findByIdAndDelete(req.params.id);
        res.redirect('/workouts');
    }
    catch (err) {
        console.log(err);
        res.redirect('/workouts');
    }
});

module.exports = router;
