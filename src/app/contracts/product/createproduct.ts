//contracts map one-to-one to the api models; they are not the entities
export class CreateProduct {
    name: string;
    price: number;
    stock: number;
}