import {mockUsers} from "../utils/constants.js";

export const resolveIndexByUserId = (req, res, next) => {
    const { params: { id } } = req;
    const parsedID = parseInt(id);
    if (isNaN(parsedID)) {
        return res.status(400).send({ msg: "Invalid ID"});
    }

    const findUserIndex = mockUsers.findIndex(user => user.id === parsedID);

    if (findUserIndex === -1) {
        return res.status(404).send({ msg: "User not found"});
    }
    req.findUserIndex = findUserIndex;
    next();
}