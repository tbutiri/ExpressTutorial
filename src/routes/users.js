import {request, Router} from 'express';
import {validateUser} from "../middleware/validate.js";
import {loggingMiddleware} from "../middleware/logging.js";
import {UserSchema} from "../schemas/user.schema.js";
import {mockUsers} from "../utils/constants.js";
import {resolveIndexByUserId} from "../middleware/resolveIndexByUser.js";

const userRouter = Router();

userRouter.get('/api/users', loggingMiddleware, (req, res) => {
    console.log(req.session.id);
    req.sessionStore.get(req.session.id, (err, session) => {
        if (err) {
            console.error(err);
            throw err;
        }
        console.log(session);
    })
    const {
        query: { filter, value }
    } = req;

    // when filter and value are undefined
    if (filter && value) return res.send(
        mockUsers.filter(user => user[filter].includes(value))
    );

    return res.send(mockUsers);
})

userRouter.get('/api/users/:id', resolveIndexByUserId, loggingMiddleware, (req, res) => {
    const { findUserIndex } = req;
    return res.send(mockUsers[findUserIndex]);
})

userRouter.post('/api/users', validateUser(UserSchema), loggingMiddleware, (req, res) => {
    console.log(req.headers);
    const { body } = req;
    console.log(body);
    const newUser = { id: mockUsers[mockUsers.length - 1].id + 1, ...body };
    mockUsers.push(newUser);
    return res.status(200).send(mockUsers);
})

userRouter.put('/api/users/:id', resolveIndexByUserId, loggingMiddleware, (req, res) => {
    const { body, findUserIndex } = req;
    mockUsers[findUserIndex] = { id: mockUsers[findUserIndex].id, ...body };
    return res.status(200).send(mockUsers[findUserIndex]);
})

userRouter.patch('/api/users/:id', resolveIndexByUserId, loggingMiddleware, (req, res) => {
    const { body, findUserIndex } = req;
    mockUsers[findUserIndex] = { ...mockUsers[findUserIndex], ...body };
    return res.status(200).send(mockUsers);
})

userRouter.delete('/api/users/:id', resolveIndexByUserId, loggingMiddleware, (req, res) => {
    const { findUserIndex } = req;
    mockUsers.splice(findUserIndex, 1);
    return res.status(200).send(mockUsers);
})

export default userRouter;