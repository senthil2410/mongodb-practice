
import { addProduct, deleteProductById, filterByName, filterbyPrice, filterProductbyPriceandCategory, filterProducts, getallProduct, provideDiscount, updateProduct, updateProductByStatus } from "../service/productService.js";

export const handleAddProduct=async(req,res)=>
{
    try
    {
    const {name,price,category,stock}=req.body;
    const id=req.user.id;
    const result=await addProduct({name,price,category,stock,id});
    if(!result)
    {
     return res.status(500).json({messgae:"Failed to add Product"});
    }
     res.status(201).json({ message: "Productcreated",result });
    }
    catch(error)
    {
      res.status(500).json({error:error.message});
    }

}

export const handleUpdateProductById=async(req,res)=>
{
    try{
        const id=req.params.id;
        const result=await updateProduct(id,req.body);
        if(!result)
        {
          return res.status(500).json({message:"Failed to update product"});
        }
        res.status(200).json({message:"Product updated sucessfully",result});
    }
    catch(error)
    {
         res.status(500).json({error:error.message});
    }
}


export const handleGetAllProduct=async(_req,res)=>
{
    try
    {
      const result=await getallProduct();
      if(!result)
      {
        return res.status(404).json({message:"No product Found"});
      }
      res.status(200).json({message:"product fetched sucessfully",result});

    }
    catch(error)
    {
        res.status(500).json({error:error.message});
    }
}

export const handleFilterProductByPriceandCategory =async(req,res)=>
{
    try
    {
        const result=await filterProductbyPriceandCategory(req.body)
        if(!result)
        {
            return res.status(404).json({message:"No product Found"});
        }
        res.status(200).json({message:"filtered Products",result});
    }
    catch(error)
    {
      res.status(500).json({error:error.message});
    }
  
}

export const handleFilterByName=async(req,res)=>
{
  try
  {
   const result=await filterByName(req.params);
   if(!result)
   {
     return res.status(404).json({message:'No Product Found'});
   }
   res.status(200).json({message:"Filtered Products",result});
}
  catch(error)
  {
    res.status(500).json({error:error.message});
  }
}

export const  handleFilterByPrice=async(req,res)=>
{
  try
  {
    const result=await filterbyPrice(req.query);
    if(!result)
    {
      return res.status(404).json({message:"No product with this  price range Found"});
    }
     res.status(200).json({message:"Filtered Product",result});
   }
  catch(error)
  {
     res.status(500).json({error:error.message});
  }
 }


 export const handleDiscount=async(req,res)=>
 {
  try
  {
   const result =await provideDiscount(req.body);
   if(!result)
   {
    return res.status(404).json({message:"No product found"})
   }
   res.status(200).json({message :"Discounted price is",result});
  }
  catch(error)
  {
    res.status(500).json({error:error.message});
  }
 }

 export const handleUpdateProductByStatus=async(_req,res,next)=>
 {
    try{
      const result=await updateProductByStatus();
      if(!result)
      {
       return res.status(400).json({message:"No Product to Update"});
      }
      res.status(200).json({message:"Update the product",result});
    }
    catch(error)
    {
        res.status(500).json({error:error.message});
    }
 }

 export const handleDeleteProductById=async(req,res)=>
 {
   try{
     const result=await deleteProductById(req.params);
     if(result.sucess)
     {
      return res.status(200).json({message:result.message});
     }
     return res.status(404).json({message:result.message});
   }
   catch(error)
   {
       return res.status(500).json({message:"Internal Server Error",error});
   }
 }

 export const handleFilterProduct=async(req,res,next)=>
 {
   try
   {
    const result=await filterProducts(req.query);
    if(result.success)
    {
      return res.status(200).json({success: true, products:result.product })
    }
    return res.status(404).json({ success: false,message: result.message});
   }
   catch(err)
   {
      next(err);
   }
 }



