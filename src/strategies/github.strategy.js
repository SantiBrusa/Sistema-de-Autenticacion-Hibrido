import passport from "passport";
import { Strategy as GitHubStrategy } from "passport-github2";

import User from "../models/User.js";

passport.use(
  new GitHubStrategy(
    {
      clientID: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,

      callbackURL: "http://localhost:3000/api/v1/auth/github/callback",
    },

    async (accessToken, refreshToken, profile, done) => {
      try {
        let user = await User.findOne({
          githubId: profile.id,
        });

        if (!user) {
          user = await User.create({
            githubId: profile.id,
            username: profile.username,
            email:
              profile.emails?.[0]?.value || `${profile.username}@github.com`,
          });
        }

        done(null, user);
      } catch (error) {
        done(error);
      }
    },
  ),
);
