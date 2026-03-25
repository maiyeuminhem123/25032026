const mongoose = require('mongoose');
const Product = require('../models/product.model');
const Inventory = require('../models/inventory.model');
const asyncHandler = require('../utils/asyncHandler');
const httpError = require('../utils/httpError');

const createProduct = asyncHandler(async (req, res) => {
  const { name, sku, price } = req.body;

  if (!name) {
    throw httpError(400, 'name is required');
  }

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const [newProduct] = await Product.create(
      [{ name, sku, price }],
      { session }
    );

    await Inventory.create(
      [
        {
          product: newProduct._id,
          stock: 0,
          reserved: 0,
          soldCount: 0
        }
      ],
      { session }
    );

    await session.commitTransaction();

    return res.status(201).json({
      message: 'Create product + inventory successfully',
      data: newProduct
    });
  } catch (error) {
    await session.abortTransaction();

    if (error.code === 11000) {
      throw httpError(409, 'sku already exists');
    }

    throw error;
  } finally {
    session.endSession();
  }
});

module.exports = {
  createProduct
};
