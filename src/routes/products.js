import { Router } from "express";
const productRouter = Router();

productRouter.get('/api/products', (req, res) => {
    console.log(req.cookies);
    console.log(req.signedCookies.Name);

    // if (req.cookies.Name) {
    //     console.log(`Welcome back, ${req.cookies.Name}!`);
    // } else {
    //     console.log('Hello, new visitor!');
    // }

    if (req.cookies.Name === 'Tudor') {
        console.log('Welcome back, Tudor! Here are your products:');
        res.send([
            {id: 1, name: "Laptop", price: 1000},
            {id: 2, name: "Mouse", price: 50},
            {id: 3, name: "Keyboard", price: 150}
        ])
    } else {
        console.log('Hello, new visitor! Here are some products you might like:');
        res.status(403).send({ msg: "Please log in to see personalized product recommendations." });
    }


})

export default productRouter;