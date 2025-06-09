import { type SchemaTypeDefinition } from "sanity";
import product from "./product";
import category from "./category";
import brand from "./brand";
import page from "./page";
import homepage from "./homepage";
import collection from "./collection";
import blogPost from "./blogPost";

export const schemaTypes = [
  // E-commerce schemas
  product,
  category,
  brand,
  collection,

  // Content schemas
  page,
  homepage,
  blogPost,
];
