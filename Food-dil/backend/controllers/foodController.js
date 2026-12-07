import foodModel from "../models/foodModel.js";
import fs from 'fs'

// add food item

const addFood = async (req,res) => {
  let image_name = req.file.filename;

  const food = new foodModel({
    name: req.body.name,
    description: req.body.description,
    price: req.body.price,
    category: req.body.category,
    image:image_name
  })
  try {
    await food.save();
    res.json({ success: true, message: "Food Added" })
  }
  catch (error){
    console.log(error)
    res.json({success:false,message:"Error! Food not Added"})
  }
}
const listFood = async (req, res) => {
  try{
    const foods = await foodModel.find({})//The {} in find({}) is the filter (query) object. An empty object means "no conditions," so MongoDB returns every document in the collection.
    res.json({success:true,data:foods})
  }
  catch (error) {
    console.log(error)
    res.json({success:false,message:'error'})
  }
}
const remove_one = async (req, res) => {
  try {
    const theFood = await foodModel.findById(req.body.id);
    fs.unlink(`uploads/${theFood.image}`, () => { })
    
    await foodModel.findByIdAndDelete(req.body.id);
    res.json({success:true,message:'food removed'})
  }
  catch (error){
    console.log('error while deleting food')
    res.json({success:false,message:'food not removed'})
  }
}
export {addFood,listFood,remove_one}