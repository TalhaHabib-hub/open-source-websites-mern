import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import Stripe from "stripe";

/*
Stripe is the industry standard for online payments because it offers clean, developer-friendly APIs, strong security, global currency support, and an easy sandbox mode to test transactions safely without real money.
*/
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const frontend_url = " http://localhost:5173";

// placing user order for frontend
const placeOrder = async (req, res) => {
  try {
    const newOrder = new orderModel({
      userId: req.body.userId,
      items: req.body.items,
      amount: req.body.amount,
      address: req.body.address,
    });
    await newOrder.save();
    await userModel.findByIdAndUpdate(req.body.userId, { cartData: {} });

    // Talha to create stripe payment link using the stripe to create the stripe payment link first we have to create the line items which here will insert all the product data currency and unit amount and quantity so we will type
    const line_items = req.body.items.map((item) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.name,
        },
        unit_amount: item.price * 100 * 276,
      },
      quantity: item.quantity,
    }));
    line_items.push({
      price_data: {
        currency: "usd",
        product_data: {
          name: "Delivery Charges",
        },
        unit_amount: 2 * 100 * 276,
      },
      quantity: 1,
    });
    // talha after creating the lineitems we will create a session
    const session = await stripe.chechout.sessions.create({
      line_items: line_items,
      mode: "payment",
      // if payment is successfull we will be redirected to this automatically
      success_url: `${frontend_url}/verify?success=true&ordeId=${newOrder._id}`,
      cancel_url: `${frontend_url}/verify?success=false&ordeId=${newOrder._id}`,
    });

    res.json({ success: true, session_url: session.url });
  } catch (err) {
    console.log(err);
    res.json({ success: false, message: "Error" });
  }
};
export { placeOrder };
