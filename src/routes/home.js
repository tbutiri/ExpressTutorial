import Router from 'express';
const homeRoute = Router();

homeRoute.get('/', (req, res) => {
    console.log(req.session);
    console.log(req.session.id);
    req.session.visited = true;
    res.cookie('Name', 'Tudor', {maxAge: 60000 * 60, httpOnly: true, signed: true});
    res.status(201).send('Hello World!');
});

export default homeRoute;