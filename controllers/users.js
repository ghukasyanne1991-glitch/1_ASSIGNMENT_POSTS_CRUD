import moment from 'moment';
import utils from '../services/utils.js';
import * as usersModel from '../models/users.js';

const { AUTH_SECRET } = process.env;

export default {
    async login(req, res, next) {
        try {
            const { email, password } = req.body;

            const user = await usersModel.findUserByEmail(email);

            if (!user || !usersModel.checkPassword(user.password, password)) {
                return res.status(422).json({
                    status: 'error',
                    message: 'email or password are invalid',
                });
            }

            const payload = JSON.stringify({
                userId: user.id,
                expiresIn: moment().add(5, 'minutes').toISOString(),
            });

            const token = utils.encrypt(payload, AUTH_SECRET);

            //  password հանում ենք
            const { password: _, ...safeUser } = user;

            res.json({
                status: 'ok',
                token,
                user: safeUser,
            });
        } catch (e) {
            next(e);
        }
    },

    async registration(req, res, next) {
        try {
            const { username, password, email, address } = req.body;

            if (!username || !password || !email) {
                return res.status(422).json({
                    status: 'error',
                    message: 'Username, email and password are required'
                });
            }

            const user = await usersModel.createUser({
                username,
                password,
                email,
                address: address || '-',
            });

            //  password հանում ենք
            const { password: _, ...safeUser } = user;

            res.json({
                status: 'ok',
                user: safeUser,
            });
        } catch (e) {
            next(e);
        }
    },

    async profile(req, res, next) {
        try {
            res.json({
                status: "ok",
                user: req.user,
            });
        } catch (e) {
            next(e);
        }
    }
};