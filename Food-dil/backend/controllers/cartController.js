import foodModel from "../models/foodModel.js";
import userModel from "../models/userModel.js";

const add_to_cart = async (req, res) => {
  try {
    const user = await userModel.findById( req.body.userId );
    const cartData = await user.cartData;
    if (!cartData[req.body.itemId]) {
      cartData[req.body.itemId] = 1;
    } else {
      cartData[req.body.itemId] += 1;
    }
    await userModel.findByIdAndUpdate(req.body.userId,
      { cartData })
    res.json({success:true, message:"item is added to the cart"})
  } catch (error) {
    console.log(error);
    res.json({success:false, message:"item isn't added to the cart, due to error"})

  }
};
const remove_from_cart = async (req, res) => {
  try {
    const user_id = req.body.userId;
    const user =await  userModel.findById(user_id);
    const cartData = await user.cartData;
    const item_id = req.body.itemId;
    if (cartData[item_id]) {
      cartData[item_id] -= 1;
      if (cartData[item_id] == 0) {
        delete cartData[item_id];
      }
    } else {
      res.json({success:false, message:"your cart doesn't has item"})
    }
    await userModel.findByIdAndUpdate(user_id, {cartData});
    res.json({success:true, message :"an item is removed from cart"})
  } catch (error) {
    console.log(error);
    res.json({success:false, message :"the item isn't removed from cart"})
}
};
const cart_list = async (req, res) => {
  
  try{
  const foods = await foodModel.find({});
  const user_id = req.body.userId;
  const user =await  userModel.findById(user_id);
    const cartData = user.cartData;
    
  // const foodList = foods.filter((each) => cartData[each._id.toString()]>0);
    res.json({ success: true, data: cartData })
  } catch (error) {
    console.log(error);
    res.json({success:false,message:'the listing is failed'})
    }
};
export { add_to_cart, remove_from_cart, cart_list };
