import userModel from "../models/userModel";
import JWT from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import validator from 'validator'



const login = async (req, res)=>{
  
}

const createToken = (id) => {
  return JWT.sign({id}, process.env.JWT_SECRET)
}

const register = async (req, res)=>{
  const { email, name, password } = req.body;
  try {
    const exists = await userModel.findOne({ email });
    if (exists) {
      return res.json({success:false,massage:'User already exists'})
    }
    if (!validator.isEmail(email)) {
      return res.json({success:false,massage:'please enter correct email'})
    }
    if (email.length < 8) {
      return res.json({success:false,massage:'email can be atleast 8 characters'})
    }

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)
    
    const newUser = new userModel({
      name: name,
      email: email,
      password:hashedPassword
    })

    const user = newUser.save();
    const token = createToken(user._id);
    return res.json({success:true,token})
    
  } catch (error) {
console.log('ERROR')
    return res.json({success:false,massage:'there is an error'})
  }
}
export {login,register}