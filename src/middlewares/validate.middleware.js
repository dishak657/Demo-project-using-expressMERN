import { ZodError } from "zod";

export const validate = (schema) => (req, res, next) => {
    try {
        req.body = schema.parse(req.body);
        next();
    } catch (err) {
    console.log("ZOD ERROR:", err); // keep this once

    if (err instanceof ZodError) {
        return res.status(400).json({
            message: "Validation failed",
            errors: err.issues, // THIS IS THE KEY
            });
        }
        return res.status(500).json({
            message: "Internal server error",
        });
    }
};

//THIS IS CUSTOM VALIDATION MIDDLEWARE THAT USES A ZOD SCHEMA TO VALIDATE THE INCOMING REQUEST BODY ,IF THE DATA IS VALID THE REQUEST PROCEEEDS TO THE NEXT CONTROLLER OTHERWISE A PROPER ERROR RESPONSE IS RETURN