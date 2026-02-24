import passport from 'passport';
import { Strategy } from 'passport-local';
import {mockUsers} from "../utils/constants.js";


passport.serializeUser((user, done) => {
    console.log('Inside serializeUser function, user object: ', user);
    return done(null, user.id)
});

passport.deserializeUser((id, done) => {
    console.log('Inside deserializeUser function, ID: ', id);
    try {
        const findUser = mockUsers.find((user) => user.id === id);
        if (!findUser) throw new Error('User not found');
        return done(null, findUser);
    } catch (error) {
        return done(error, null);
    }
});

export default passport.use(
    new Strategy({ usernameField: "name" }, (username, password, done) => {
        console.log("Username: ", username);
        console.log("Password: ", password);

        try {
            const findUser = mockUsers.find((user) => user.name === username);
            if (!findUser) throw new Error('User not found');
            if (findUser.password !== password) throw new Error('Invalid password');
            return done(null, findUser);
        } catch (error) {
            return done(error, null);
        }
    })
)