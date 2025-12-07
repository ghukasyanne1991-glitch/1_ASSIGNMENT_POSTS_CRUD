import moment from "moment";
import HttpErrors from "http-errors";
import utils from "../services/utils.js";
import * as usersModel from '../models/users.js';

const { AUTH_SECRET } = process.env;

export default async function authorize(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return next(new HttpErrors(401, "No token provided"));
    }

    const token = authHeader.startsWith("Bearer ")
        ? authHeader.slice(7)
        : authHeader;

    try {
        const decrypted = utils.decrypt(token, AUTH_SECRET);
        const data = JSON.parse(decrypted);

        const user = await usersModel.findUserByID(data.userId);
        if (!user) {
            return next(new HttpErrors(401, "User not found"));
        }

        if (data.expiresIn && moment().isAfter(data.expiresIn)) {
            return next(new HttpErrors(401, "Token expired"));
        }

        req.user = user;

        next();
    } catch (err) {
        return next(new HttpErrors(401, "Invalid token"));
    }
}