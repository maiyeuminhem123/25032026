const mongoose = require('mongoose');
const Inventory = require('../models/inventory.model');
const Product = require('../models/product.model');
const asyncHandler = require('../utils/asyncHandler');
const httpError = require('../utils/httpError');

function parseQuantity(quantity) {
  const q = Number(quantity);
  if (!Number.isFinite(q) || q <= 0) {
    throw httpError(400, 'quantity must be a number > 0');
  }
  return q;
}

async function ensureProductExists(productId) {
  if (!mongoose.Types.ObjectId.isValid(productId)) {
    throw httpError(400, 'Invalid product id');
  }

  const product = await Product.findById(productId).lean();
  if (!product) {
    throw httpError(404, 'Product not found');
  }
}

const getAllInventories = asyncHandler(async (req, res) => {
  const inventories = await Inventory.find()
    .populate('product')
    .sort({ createdAt: -1 });

  res.json({
    message: 'Get all inventory successfully',
    data: inventories
  });
});

const getInventoryById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw httpError(400, 'Invalid inventory id');
  }

  const inventory = await Inventory.findById(id).populate('product');

  if (!inventory) {
    throw httpError(404, 'Inventory not found');
  }

  res.json({
    message: 'Get inventory by id successfully',
    data: inventory
  });
});

const addStock = asyncHandler(async (req, res) => {
  const { product, quantity } = req.body;
  const q = parseQuantity(quantity);

  await ensureProductExists(product);

  const inventory = await Inventory.findOneAndUpdate(
    { product },
    { $inc: { stock: q } },
    { new: true }
  ).populate('product');

  if (!inventory) {
    throw httpError(404, 'Inventory not found for this product');
  }

  res.json({
    message: 'Add stock successfully',
    data: inventory
  });
});

const removeStock = asyncHandler(async (req, res) => {
  const { product, quantity } = req.body;
  const q = parseQuantity(quantity);

  await ensureProductExists(product);

  const inventory = await Inventory.findOneAndUpdate(
    {
      product,
      stock: { $gte: q }
    },
    { $inc: { stock: -q } },
    { new: true }
  ).populate('product');

  if (!inventory) {
    throw httpError(400, 'Not enough stock or inventory not found');
  }

  res.json({
    message: 'Remove stock successfully',
    data: inventory
  });
});

const reservation = asyncHandler(async (req, res) => {
  const { product, quantity } = req.body;
  const q = parseQuantity(quantity);

  await ensureProductExists(product);

  const inventory = await Inventory.findOneAndUpdate(
    {
      product,
      stock: { $gte: q }
    },
    { $inc: { stock: -q, reserved: q } },
    { new: true }
  ).populate('product');

  if (!inventory) {
    throw httpError(400, 'Not enough stock or inventory not found');
  }

  res.json({
    message: 'Reservation successfully',
    data: inventory
  });
});

const sold = asyncHandler(async (req, res) => {
  const { product, quantity } = req.body;
  const q = parseQuantity(quantity);

  await ensureProductExists(product);

  const inventory = await Inventory.findOneAndUpdate(
    {
      product,
      reserved: { $gte: q }
    },
    { $inc: { reserved: -q, soldCount: q } },
    { new: true }
  ).populate('product');

  if (!inventory) {
    throw httpError(400, 'Not enough reserved quantity or inventory not found');
  }

  res.json({
    message: 'Sold successfully',
    data: inventory
  });
});

module.exports = {
  getAllInventories,
  getInventoryById,
  addStock,
  removeStock,
  reservation,
  sold
};
