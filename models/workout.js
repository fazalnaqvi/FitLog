// workout model - this is what each workout looks like in the database
const mongoose = require('mongoose');

let workoutModel = mongoose.Schema({
     // name of the exercise
    exercise: { type: String, required: true },
    // strength, cardio, etc from the dropdown
    category: { type: String, required: true },
    // day of the workout
    date:     { type: Date,   required: true },
     // minutes, has to be at least 1
    duration: { type: Number, required: true, min: 1 },
     // optional
    sets:     Number, 
    reps:     Number,                                     
    weight:   Number,
    notes:    String
},

     {// the collection name in atlas
    collection: "workouts"  
});

// export it so the routes file can use it
module.exports = mongoose.model('Workout', workoutModel);
