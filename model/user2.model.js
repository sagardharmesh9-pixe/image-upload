const {Schema ,model} = require("mongoose");
const bcrypt = require("bcrypt");


const userSchema =new Schema({
    fullname:{
        type:String,
        trim:true,
        lowercase:true,
        required:true
    },
    email:{
        type:String,
        trim:true,
        lowercase:true,
        required:true,
        
    },
    mobile:{
        type:String,
        required:true
         
    },
    password:{
        type:String,
        required:true
    },
    
    

},{timestamps:true})

userSchema.pre("save", async function () {
    
  const count = await model("User").countDocuments({ email: this.email });
  console.log(count)
  if (count > 0) throw new Error("Email already exist");
});

userSchema.pre("save", async function () {
  const hashPassword = await bcrypt.hash(this.password.toString(), 12);
  this.password = hashPassword;
});


const usermodel2 = model("User2",userSchema);

module.exports = usermodel2;
