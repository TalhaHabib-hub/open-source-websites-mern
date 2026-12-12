import jwt from 'jsonwebtoken'

/* 
Had created token like this
 const createToken = (id) => {
  return JWT.sign({ id }, process.env.JWT_SECRET);
};

Talha this below middleware is recieving the id using the token
*/

const authMiddleware = async (req, res, next) => {
  const { token } = req.headers;
  if (!token) {
    return res.json({success:false,message:"Not Authorized Login Again"})
  }
  try {
    const token_decode = jwt.verify(token, process.env.JWT_SECRET);
    req.body = req.body || {}
    req.body.userId = token_decode.id;
    next();
  } catch(error) {
    console.log(error);
    res.json({success:false, message:"Error"})
  }
}

export default authMiddleware;