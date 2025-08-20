const  slugify = require('slugify')
const categoryModel=require('../models/categoryModel')

const createCategoryController=async(req,res)=>{
    try{
        const {name}=req.body
        if(!name)
        {
            res.status(400).send({Error:"Name Is Required"})
        }
        let existingCategory=await categoryModel.findOne({name})
        if(existingCategory)
        {
            res.status(200).send({
                success:true,
                message:"Category Already Exists"
            })
        }
        let category=await new categoryModel({name,slug:slugify(name)}).save()
        res.status(201).send({
            success:true,
            message:"New Category Created Successfully",
            category
        })
    }catch(error){
        res.status(500).send({
            success:false,
            message:"Error While Creating New Category",
            error
        })
    }
}

const getAllCategoriesController=async(req,res)=>{
    try{
        let categories=await categoryModel.find({})
        res.status(200).send({
            success:true,
            message:"Got All Categories",
            categories
        })
    }catch(error){
        res.status(500).send({
            success:false,
            message:"Error While Getting All Categories",
            error
        })
    }
}

const getSingleCategoryController=async(req,res)=>{
     try{
        const category=await categoryModel.findOne(req.params)
         res.status(200).send({
            success:true,
            message:"Got Single Category",
            category
        })
    }catch(error){
        res.status(500).send({
            success:false,
            message:"Error While Getting All Categories",
            error
        })
    }
}

const updateCategoryController=async(req,res)=>{
    try{
         const {name}=req.body
         const{id}=req.params
         const category=await categoryModel.findByIdAndUpdate(id,{name,slug:slugify(name)},
        {new:true})
        res.status(200).send({
            success:true,
            message:"Category Updated Successfully",
            category
        })
    }catch(error){
        res.status(500).send({
            success:false,
            message:"Error While Updating Category",
            error
        })
}
}
const deleteCategoryController=async(req,res)=>{
    try{
          const {id}=req.params
          await categoryModel.findByIdAndDelete(id)
          res.status(200).send({
            success:true,
            message:"Category Deleted Successfully"
          })
    }catch(error){
        res.status(500).send({
            success:false,
            message:"Error While Deleting Category",
            error
        })
 }
}

module.exports={createCategoryController,getAllCategoriesController,getSingleCategoryController,updateCategoryController,deleteCategoryController}