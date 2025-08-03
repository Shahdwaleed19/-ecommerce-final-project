
import jwt from 'jsonwebtoken'



export const verifyToken = (req, res, next )=>{

    jwt.verify(req.headers.token, process.env.JWT_SECRET, async(err, decoded)=>{
    if(err) return res.status(401).json({message:"invalid token"})
console.log("Received token:", req.headers.token);

        req.decoded = decoded
       next()
        
})
}