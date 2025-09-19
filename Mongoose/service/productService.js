import products from "../model/product.js";

export const addProduct = async ({ name, price, category, stock, id }) => {
  if (!name || !price || !category || !stock) {
    throw new Error("Invalid Details");
  }
  try {
    const product = await products.findOne({ name });

    if (product) {
      throw new Error("Product already exists");
    }
    const newProduct = await products.create({
      adminId: id,
      name,
      price,
      category,
      stock,
    });

    return {
      message: "new Product",
      newProduct,
    };
  } catch (error) {
    console.error("Error ", error);
    throw error;
  }
};

export const getallProduct = async () => {
  try {
    const allProducts = await products.find();
    const productwithDetails=await products.find().populate('adminId');
    return { allProducts };
  } catch (error) {
    console.error;
  }
  "Error ", error;
};

export const updateProduct = async (id, { stock, price }) => {
  try {
    const product = await products.findById(id);
    if (!product) {
      throw new Error("Product not fOUND");
    }
    const updateFields = {};
    if (stock !== undefined) {
      updateFields.stock = stock + product.stock;
    }
    if (price !== undefined) {
      updateFields.price = price;
    }
    const result = await products.updateOne(
      { _id: id },
      { $set: updateFields }
    );

    return result;
  } catch (error) {
    console.error("Error ", error);
    throw error;
  }
};

export const filterProductbyPriceandCategory = async ({
  category,
  page = 1,
  limit = 3,
}) => {
  if (!category) {
    throw new Error("Missing fields to filter");
  }
  try {
    const filter = await products
      .find({ category })
      .select("name price -_id")
      .sort({ price: -1 })
      .skip(Number(page) * Number(limit))
      .limit(Number(limit));

    return { filter };
  } catch (error) {
    console.error("Error ", error);
    throw error;
  }
};

export const filterByName = async ({ searchTerm, category }) => {
  try {
    const filter = await products
      .find({
        category,
        name: { $regex: searchTerm, $options: "i" },
      })
      .select("name price -_id");

    console.log("Filtered Product", filter);
    return filter;
  } catch (error) {
    console.error("Error ", error);
    throw error;
  }
};

export const filterbyPrice=async({minPrice,maxPrice,category})=>
{
  try
  {
    const filter =await products.find({category} )
                                .find({price:{$gte:minPrice,$lte:maxPrice}});
    console.log("Filtered Product",filter);
    return filter;
  }
  catch(error)
  {
    console.error("Error",error)
    throw error;
  }
}

export const provideDiscount=async({name,percentage})=>
{
  const discount=(100-percentage)/100 ;

  const old_product=await products.find({name})
                                  .select("price -_id");
    console.log(old_product);
  try{
  const result=await products.updateOne(
    {name},
    {
      $mul:{price:discount}
    });
   const new_product=await products.find({name})
                                   .select("price -_id");

    return {modified :result.modifiedCount,old_price:old_product,new_price:new_product};
   }
   catch(error)
   {
    console.error("Error",error)
    throw error;
   }

}

export const updateProductByStatus=async()=>
{
  try{
  const updateResult=await products.updateMany(
      {stock:{$gte:1}},
      {$set:{inActive:true}})
    if (updateResult.modifiedCount === 0) {
      throw new Error("No active products updated");
    }
  return updateResult;

  }
  catch(error)
  {
    console.error("Error",)
  }

}
