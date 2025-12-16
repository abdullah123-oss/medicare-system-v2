import bcrypt from "bcryptjs";
import User from "../../models/User.model.js";
import Otp from "../../models/Otp.model.js";
import { sendEmail } from "../../utils/sendEmail.js";
import crypto from "crypto";

export const register = async(req,res)=>{
  try{
    const {name,email,phone,password,role}=req.body;

    let user = await User.findOne({email});
    if(user && user.isEmailVerified) 
      return res.status(400).json({message:"Email already exists"});

    // Password strength check
const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

if (!strongPasswordRegex.test(password)) {
  return res.status(400).json({
    message: "Password must be at least 8 characters and include uppercase, lowercase, number, and special character."
  });
}


    const passwordHash = await bcrypt.hash(password,10);


    // Create user if not exists OR update previous unverified user
    user = await User.findOneAndUpdate(
      { email },
      { name,email,phone,passwordHash,role,isEmailVerified:false },
      { upsert:true, new:true }
    );

    // Ensure only one active OTP per email/purpose
    await Otp.deleteMany({ email, purpose:"signup" });

    // Generate OTP
    const otp = String(Math.floor(100000 + Math.random()*900000)); // 6 digit
    const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");

    await Otp.create({
      email,
      otp:hashedOtp,
      purpose:"signup",
      expiresAt: Date.now()+ 5*60*1000   // 5 minutes expiry
    });

    // Send OTP Email
    await sendEmail(email,"Verify your account",
      `<h2>Your OTP is ${otp}</h2><p>Valid for 5 minutes.</p>`);

    res.json({message:"OTP sent to email. Verify to complete registration."});
  }
  catch(err){
    console.log(err);
    res.status(500).json({message:"Server error"});
  }
};
