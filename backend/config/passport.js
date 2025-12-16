import passport from "passport";
import GoogleStrategy from "passport-google-oauth20";
import User from "../models/User.model.js";
import { generateToken } from "../utils/generateToken.js";

passport.use(
  new GoogleStrategy.Strategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "/api/auth/google/callback"
    },

    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails[0].value;

        let user = await User.findOne({ email });

        if (!user) {
          // Create new user
          user = await User.create({
            name: profile.displayName,
            email,
            phone: "N/A",
            passwordHash: "",
            role: "patient",
            isEmailVerified: true   // social logins are auto verified
          });
        }

        const token = generateToken(user);
        return done(null, { user, token });

      } catch (error) {
        return done(error, null);
      }
    }
  )
);

export default passport;
