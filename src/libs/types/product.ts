import { ObjectId } from "mongoose";

import {
  ProductCollection,
  // ProductSize,
  ProductStatus,
  ProductUnit,
} from "../enums/product.enum";

export interface Product {
  _id: ObjectId;
  productStatus: ProductStatus;
  productCollection: ProductCollection;
  productName: string;
  productPrice: number;
  productLeftCount: number;
  productAmount?: number;
  productUnit?: ProductUnit;
  productVolume?: number;
  productDesc?: string;
  productImages: string[];
  productViews: number;
  createAt: Date;
  updateAt: Date;
}

export interface ProductInquiry {
  order: string;
  page: number;
  limit: number;
  productCollection?: ProductCollection;

  search?: string;
}

export interface ProductInput {
  productStatus?: ProductStatus;
  productCollection: ProductCollection;
  productName: string;
  productPrice: number;
  productLeftCount: number;
  productAmount?: number;
  productUnit?: ProductUnit;
  productVolume?: number;
  productDesc?: string;
  productImages?: string[];
  productViews?: number;
}

export interface ProductUpdateInput {
  _id: ObjectId;
  productStatus?: ProductStatus;
  productCollection?: ProductCollection;
  productName?: string;
  productPrice?: number;
  productLeftCount?: number;
  productAmount?: number;
  productUnit?: ProductUnit;
  productVolume?: number;
  productDesc?: string;
  productImages?: string[];
  productViews?: number;
}
