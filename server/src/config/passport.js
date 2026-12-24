import passport from "passport";
import {Strategy as LocalStrategy} from "passport-local";
import {Strategy as JwtStrategy,ExtractJwt} from "passport-jwt";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
// Strategies are configured as an extension point. The starter's API uses its own cookie auth middleware.
passport.use("local",new LocalStrategy({usernameField:"email",passwordField:"password"},async(email,password,done)=>{try{const user=await User.findOne({email:email.toLowerCase()});if(!user||!await bcrypt.compare(password,user.passwordHash))return done(null,false);return done(null,user);}catch(e){return done(e);}}));
passport.use("jwt",new JwtStrategy({jwtFromRequest:ExtractJwt.fromExtractors([req=>req?.cookies?.token]),secretOrKey:process.env.JWT_SECRET||"dev-secret"},async(payload,done)=>{try{const user=await User.findById(payload.id);return done(null,user||false);}catch(e){return done(e,false);}}));
export default passport;
