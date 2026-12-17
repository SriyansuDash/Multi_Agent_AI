import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
dotenv.config({ path: fileURLToPath(new URL('../.env', import.meta.url)) });
if(!process.env.PORT){
    throw new Error ("Cann't find PORT");
}
if(!process.env.AUTH_SERVICE){
    throw new Error("AuthService is unavailable")
}
if(!process.env.FRONTEND_URL){
    throw new Error("Unable to retrive frontend url");
}
if(!process.env.REDIS_URL){
    throw new Error("Unable to retrive redis url");
}

const config= {
    PORT : process.env.PORT,
    AUTH_SERVICE : process.env.AUTH_SERVICE,
    FRONTEND_URL : process.env.FRONTEND_URL,
    REDIS_URL : process.env.REDIS_URL
}

export default config;