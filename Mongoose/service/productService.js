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
