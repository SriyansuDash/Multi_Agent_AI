import redis from "../../shared/redis/redis.js";

const protect = async (req,res,next)=>{
    try{
        const sessionId = req.cookie?.session;
        if(!sessionId){
            return res.status(400).json({
                message: "Unauthorized"
            });
        }

        const sessionData = await redis.get(`session ${sessionId}`);
        if(!sessionData){
            return res.status(400).json({
                message: "Session Expired"
            });
        }

        req.user = JSON.parse(sessionData);
        next();
    }catch(error){
        return res.status(500).json({
            message: "Protect Error" , error
        })
    }
}

export default protect 