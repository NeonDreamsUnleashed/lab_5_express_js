import { randomUUID } from 'crypto';

export interface ProductCreateDto {
  name: string;
  price: number;
  ageOfIssue: number;
  lifeTime: number;
  orderId?: string | null;
}

export interface IProduct {
  id: string;
  name: string;
  price: number;
  ageOfIssue: number;
  lifeTime: number;
  orderId: string | null;
}

export class Product implements IProduct {
  public id: string;
  public name: string;
  public price: number;
  public ageOfIssue: number;
  public lifeTime: number;
  public orderId: string | null;

  constructor(data: ProductCreateDto) {
    this.id = randomUUID();
    this.name = data.name;
    this.price = data.price;
    this.ageOfIssue = data.ageOfIssue;
    this.lifeTime = data.lifeTime;
    this.orderId = data.orderId ?? null;
  }
}
