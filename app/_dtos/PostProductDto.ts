import { ProductCategory } from "../_utlis/productCategory";

export interface PostProductData{
  name: string;
  description: string;
  price: number; 
  stockQuantity: number;
  category: string;
  imageUrl: string;
}
