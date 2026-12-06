const Cart = require('../models/Cart');
const Product = require('../models/Product');
const ApiError = require('../utils/ApiError');
const { HTTP_STATUS } = require('../constants/httpStatus');

const formatCartResponse = (cart) => {
  const items = (cart?.items || [])
    .filter((item) => item.product)
    .map((item) => {
      const price = item.product.price;
      const lineTotal = Number((price * item.quantity).toFixed(2));
      return {
        product: {
          id: item.product._id,
          name: item.product.name,
          price,
          image: item.product.image,
          stock: item.product.stock,
        },
        quantity: item.quantity,
        lineTotal,
      };
    });

  const subtotal = Number(
    items.reduce((sum, item) => sum + item.lineTotal, 0).toFixed(2)
  );
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    items,
    totalItems,
    subtotal,
  };
};

const getCart = async (userId) => {
  const cart = await Cart.findOne({ user: userId }).populate('items.product');
  return formatCartResponse(cart);
};

const addItemToCart = async (userId, { productId, quantity }) => {
  const product = await Product.findById(productId);
  if (!product) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Product not found');
  }

  let cart = await Cart.findOne({ user: userId });
  if (!cart) {
    if (quantity > product.stock) {
      throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Requested quantity exceeds available stock');
    }
    cart = await Cart.create({
      user: userId,
      items: [{ product: productId, quantity }],
    });
  } else {
    const existingItem = cart.items.find(
      (item) => item.product.toString() === productId.toString()
    );
    const newQuantity = existingItem ? existingItem.quantity + quantity : quantity;

    if (newQuantity > product.stock) {
      throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Requested quantity exceeds available stock');
    }

    if (existingItem) {
      existingItem.quantity = newQuantity;
    } else {
      cart.items.push({ product: productId, quantity });
    }
    await cart.save();
  }

  const populatedCart = await Cart.findById(cart._id).populate('items.product');
  return formatCartResponse(populatedCart);
};

const updateItemQuantity = async (userId, productId, quantity) => {
  const product = await Product.findById(productId);
  if (!product) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Product not found');
  }

  if (quantity > product.stock) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Requested quantity exceeds available stock');
  }

  const cart = await Cart.findOne({ user: userId });
  if (!cart) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Cart not found');
  }

  const existingItem = cart.items.find(
    (item) => item.product.toString() === productId.toString()
  );
  if (!existingItem) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Product not found in cart');
  }

  existingItem.quantity = quantity;
  await cart.save();

  const populatedCart = await Cart.findById(cart._id).populate('items.product');
  return formatCartResponse(populatedCart);
};

const removeItemFromCart = async (userId, productId) => {
  const cart = await Cart.findOne({ user: userId });
  if (!cart) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Cart not found');
  }

  const initialLength = cart.items.length;
  cart.items = cart.items.filter(
    (item) => item.product.toString() !== productId.toString()
  );

  if (cart.items.length === initialLength) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Product not found in cart');
  }

  await cart.save();
  const populatedCart = await Cart.findById(cart._id).populate('items.product');
  return formatCartResponse(populatedCart);
};

const clearCart = async (userId) => {
  const cart = await Cart.findOne({ user: userId });
  if (cart) {
    cart.items = [];
    await cart.save();
  }
  return formatCartResponse(cart);
};

module.exports = {
  getCart,
  addItemToCart,
  updateItemQuantity,
  removeItemFromCart,
  clearCart,
};
