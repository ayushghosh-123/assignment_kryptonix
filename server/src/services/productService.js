const Product = require('../models/Product');
const cloudinary = require('../config/cloudinary');
const ApiError = require('../utils/ApiError');
const { HTTP_STATUS } = require('../constants/httpStatus');

const uploadImageToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'ecommerce/products' },
      (error, result) => {
        if (error) {
          return reject(
            new ApiError(HTTP_STATUS.INTERNAL_SERVER_ERROR, 'Failed to upload product image')
          );
        }
        return resolve(result.secure_url);
      }
    );
    stream.end(fileBuffer);
  });
};

const ALLOWED_SORT_FIELDS = new Set([
  'price',
  '-price',
  'createdAt',
  '-createdAt',
  'name',
  '-name',
]);

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const listProducts = async ({
  page = 1,
  limit = 10,
  search,
  category,
  minPrice,
  maxPrice,
  sort = '-createdAt',
}) => {
  const query = {};

  if (typeof search === 'string' && search.trim()) {
    const safeSearch = escapeRegex(search.trim().slice(0, 100));
    query.$or = [
      { name: { $regex: safeSearch, $options: 'i' } },
      { description: { $regex: safeSearch, $options: 'i' } },
    ];
  }

  if (typeof category === 'string' && category.trim()) {
    query.category = category.trim();
  }

  const parsedMin = minPrice !== undefined ? Number(minPrice) : undefined;
  const parsedMax = maxPrice !== undefined ? Number(maxPrice) : undefined;
  if (
    (parsedMin !== undefined && Number.isFinite(parsedMin)) ||
    (parsedMax !== undefined && Number.isFinite(parsedMax))
  ) {
    query.price = {};
    if (parsedMin !== undefined && Number.isFinite(parsedMin)) query.price.$gte = parsedMin;
    if (parsedMax !== undefined && Number.isFinite(parsedMax)) query.price.$lte = parsedMax;
  }

  const safeSort =
    typeof sort === 'string' && ALLOWED_SORT_FIELDS.has(sort) ? sort : '-createdAt';

  const pageNumber = Math.max(1, Number(page) || 1);
  const limitNumber = Math.min(100, Math.max(1, Number(limit) || 10));
  const skip = (pageNumber - 1) * limitNumber;

  const [products, total] = await Promise.all([
    Product.find(query).sort(safeSort).skip(skip).limit(limitNumber),
    Product.countDocuments(query),
  ]);

  return {
    products,
    pagination: {
      total,
      page: pageNumber,
      limit: limitNumber,
      totalPages: Math.ceil(total / limitNumber),
    },
  };
};

const getProductById = async (id) => {
  const product = await Product.findById(id);
  if (!product) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Product not found');
  }
  return product;
};

const createProduct = async (data, file) => {
  let imageUrl = data.image;
  if (file) {
    imageUrl = await uploadImageToCloudinary(file.buffer);
  }

  if (!imageUrl) {
    throw new ApiError(HTTP_STATUS.BAD_REQUEST, 'Product image is required');
  }

  return Product.create({
    ...data,
    image: imageUrl,
  });
};

const updateProduct = async (id, data, file) => {
  const updateData = { ...data };
  if (file) {
    updateData.image = await uploadImageToCloudinary(file.buffer);
  }

  const product = await Product.findByIdAndUpdate(id, updateData, {
    returnDocument: 'after',
    runValidators: true,
  });

  if (!product) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Product not found');
  }

  return product;
};

const deleteProduct = async (id) => {
  const product = await Product.findByIdAndDelete(id);
  if (!product) {
    throw new ApiError(HTTP_STATUS.NOT_FOUND, 'Product not found');
  }
  return product;
};

module.exports = {
  uploadImageToCloudinary,
  listProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
