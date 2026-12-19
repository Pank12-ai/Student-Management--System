const mongoose = require("mongoose");
//using validation in studentSchema
const studentSchema = new mongoose.Schema({

   age:{
      type:Number ,
      required:[true,"Age is required"],
      min:[22,"Age cannot be less than 22"]
   },
   rollNo: {
      type:Number,
      required:[true,"Roll Number is required"],
      unique:true
   },
   gender: {
      type:String,
      enum:{
         values:["Male","Female","Other"],
         message:"gender must be Male,Female or Other"
      },
     
      required:true
   },
   course:{
     
    type: String,
    enum:{
       values: ["MCA", "BCA", "BTech"],
       message:"course must be MCA,BCA Or Btech"
    },
 
    required: true
   },
   
  
   semester: {
    type: Number,
    min: [1, "semester cannot be less than 1"],
    max: [8, "semester cannot be greater than 8"],
    required: true
},

skills: {
    type: [String],
    default: []
},

careerGoal: {
    type: String,
    required: true,
    trim: true
},

user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true
}
});

const Student = mongoose.model(
   "Student",
   studentSchema
);

module.exports = Student;  
