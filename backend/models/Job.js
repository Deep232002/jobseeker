import mongoose from "mongoose";

const jobSchema= mongoose.Schema({
 title:{type:String, require:true},
 description:{type:String, require:true},
 requirments:{type:String, require:true},
 location:{type:String},
 category:{type:String},
 type:{
    type:String,
    enum:["Remote","Full-time","Part-time","Internship","Contract"],
    require:true
 },
 company:{},
 salaryMin:{type:Number},
 salaryMax:{type:Number},
 isClosed:{type:Boolean, default:false},

},{timestamps: true})

const Job= mongoose.model("Job", jobSchema)
export default Job;