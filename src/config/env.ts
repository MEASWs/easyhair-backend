import dotenv from "dotenv";

dotenv.config();

const env = {
    port: process.env.PORT || "5000",
    mongoUri: process.env.MONGO_URL as string,
    entropy: process.env.ENTROPY as string,
    jwtSecretKey: process.env.JWT_SECRET_KEY as string,
};


export default env;
