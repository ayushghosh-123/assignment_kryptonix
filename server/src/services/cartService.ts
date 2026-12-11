import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import ApiError from '../utils/ApiError.js';
import { HTTP_STATUS } from '../constants/httpStatus.js';

interface PopulatedProduct {
  _id: unknown;
  name: string;
  price: number;
  image: string;
  stock: number;
}

interface CartItemLike {
  product: PopulatedProduct | null;
  quantity: number;
}

interface CartDocLike {
  _id: unknown;
  items: CartItemLike[];
  save: () => Promise<unknown>;
}

export interface FormattedCartResponse {
  items: Array<{
    product: {
      id: unknown;
      name: string;
      price: number;
      image: string;
      stock: number;
    };
    quantity: number;
    lineTotal: number;
  }>;
  totalItems: number;
  subtotal: number;
}

const formatCartResponse = (cart: CartDocLike | null): FormattedCartResponse => {
  const items = (cart?.items || [])
    .filter((item): item is { product: PopulatedProduct; quantity: number } => Boolean(item.product))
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

const getCart = async (userId: string): Promise<FormattedCartResponse> => {
  const cart = (await Cart.findOne({ user: userId }).populate('items.product')) as unknown as CartDocLike | null;
  return formatCartResponse(cart);
};

const addItemToCart = async (
  userId: string,
  { productId, quantity }: { productId: string; quantity: number }
): Promise<FormattedCartResponse> => {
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

  const populatedCart = (await Cart.findById(cart._id).populate('items.product')) as unknown as CartDocLike | null;
  return formatCartResponse(populatedCart);
};

const updateItemQuantity = async (
  userId: string,
  productId: string,
  quantity: number
): Promise<FormattedCartResponse> => {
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

  const populatedCart = (await Cart.findById(cart._id).populate('items.product')) as unknown as CartDocLike | null;
  return formatCartResponse(populatedCart);
};

const removeItemFromCart = async (
  userId: string,
  productId: string
): Promise<FormattedCartResponse> => {
  const cart = await Cart.findOne({ user: userId });
  if (!cart) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Cart not found');
  }

  const initialLength = cart.items.length;
  cart.items = cart.items.filter(
    (item) => item.product.toString() !== productId.toString()
  ) as typeof cart.items;

  if (cart.items.length === initialLength) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Product not found in cart');
  }

  await cart.save();
  const populatedCart = (await Cart.findById(cart._id).populate('items.product')) as unknown as CartDocLike | null;
  return formatCartResponse(populatedCart);
};

const clearCart = async (userId: string): Promise<FormattedCartResponse> => {
  const cart = await Cart.findOne({ user: userId });
  if (cart) {
    cart.items = [] as unknown as typeof cart.items;
    await cart.save();
  }
  return formatCartResponse(cart as unknown as CartDocLike | null);
};

export {
  getCart,
  addItemToCart,
  updateItemQuantity,
  removeItemFromCart,
  clearCart,
};
