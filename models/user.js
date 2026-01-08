const mongoose = require('mongoose');
const {Schema,model}=mongoose;


const user=new Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },

  password: {
    type: String,
    required: true,
    minlength: 6
  }
},{
  timestamps:true
});

const User=model('User',user);
module.exports=User;