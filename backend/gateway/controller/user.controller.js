export const getCurrentUser = (req, res)=>{
    try{
        return res.status(200).json(req.user,{
            message: "user fetched"
        })
    }catch(error){
        return res.status(500).json({
            message: "Error : ", error
        })
    }
}