import express from 'express';
import {validateUser} from "./middleware/validate.js";
import {UserSchema} from "./schemas/user.schema.js";
import {loggingMiddleware} from "./middleware/logging.js";
import userRouter from "./routes/users.js";
import productRouter from "./routes/products.js";
import homeRoute from "./routes/home.js";
import cookieParser from "cookie-parser";
import session from "express-session";
import {mockUsers} from "./utils/constants.js";
import passport from "passport";
import localStrategy from "./strategies/local-strategy.js";

const app = express();

app.use(cookieParser("helloworld"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: "helloworld",
    saveUninitialized: false,
    resave: false,
    cookie: { maxAge: 60000 * 60 }
}));

app.use(passport.initialize());
app.use(passport.session());

app.use(userRouter);
app.use(productRouter);
app.use(homeRoute);

app.post('/api/auth', passport.authenticate('local'), (req, res) => {
    res.sendStatus(200);
});

app.get('/api/auth/status', (req, res) => {
    console.log("Inside /auth/status endpoint");
    console.log(req.user);
    console.log(req.session);
    return req.user ? res.send(req.user) : res.sendStatus(401);
});
// used on every request
// app.use(loggingMiddleware);

const PORT = process.env.PORT || 2000;

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));

// app.post('/api/auth', (req, res) => {
//     const { body: { name, password }, } = req;
//     const findUser = mockUsers.find((user) => user.name === name);
//     if (!findUser || findUser.password !== password) return res.status(401).send({ msg: "Bad credentials"});
//
//     req.session.user = findUser;
//     return res.status(200).send(findUser);
// });
//
// app.get('/api/auth/status', (req, res) => {
//     req.sessionStore.get(req.session.id, (err, session) => {console.log(session)});
//     return req.session.user ? res.status(200).send(req.session.user) : res.status(401).send({ msg: "Not authenticated" });
// })
