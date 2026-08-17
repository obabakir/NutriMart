import {
  ProductCollection,
  // ProductSize,
  ProductStatus,
  ProductUnit,
  ProductVolume,
} from "../libs/enums/product.enum";
import mongoose, { Schema } from "mongoose";

const productSchema = new Schema(
  {
    productStatus: {
      type: String,
      enum: ProductStatus,
      default: ProductStatus.PAUSE,
    },

    productCollection: {
      type: String,
      enum: ProductCollection,
      required: true,
    },

    productName: {
      type: String,
      required: true,
    },

    productPrice: {
      type: Number,
      required: true,
    },
    // TODO:--- for my project
    productAmount: {
      type: Number,
      // required: true,
    },
    // --- for my project
    productLeftCount: {
      type: Number,
      required: true,
    },

    productUnit: {
      type: String,
      enum: ProductUnit,
      default: ProductUnit.GRAM,
    },

    // productSize: {
    //   type: String,
    //   enum: ProductSize,
    //   default: ProductSize.NORMAL,
    // },

    productVolume: {
      type: Number,
      enum: ProductVolume,
      default: ProductVolume.ML_250,
    },

    productDesc: {
      type: String,
    },

    productImages: {
      type: [String],
      default: [],
    },

    productViews: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);
//TODO: shu yerda unique mantigini modify qilasan
// productSchema.index(
//   { productName: 1, productSize: 1, productVolume: 1 },
//   { unique: true },
// );

export default mongoose.model("Product", productSchema);
