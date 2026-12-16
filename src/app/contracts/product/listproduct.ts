import { ListProductImage } from "./listproductimage";
//contracts map one-to-one to the api models; they are not the entities
export class ListProduct {
    id: string;
    name: string;
    stock: number;
    price: number;
    createdDate: Date;
    updatedDate: Date;
    productImageFiles?: ListProductImage[];
    imagePath: string;
}