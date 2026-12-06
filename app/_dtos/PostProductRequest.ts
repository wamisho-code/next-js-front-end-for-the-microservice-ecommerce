
export interface PostProductRequest {
  sellerId:string;
  name: string;
  description: string;
  price: number; 
  stockQuantity: number;
  category: string;
  imageUrl: string;
}
