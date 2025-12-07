import { Router } from 'express';

import controller from '../controllers/users.js';

import authorize from "../middlewares/authorize.js";
import validation from '../middlewares/validation.js';

const router = Router();

import schema from '../schemas/users.schema.js';

router.post(
    '/registration',
    validation(schema.registration),
    controller.registration
);
router.post(
    '/login',
    validation(schema.login),
    controller.login,
);

router.get('/profile', authorize, controller.profile);

router.get('/views/registration', (req, res)=>{
    res.render('registration');
});

router.get('/views/login', (req, res)=>{
    res.render('login');
})

export default router;

// uses/registration
// users/login

//users/views/registration
//users//views/login