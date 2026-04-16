import { randomUUID } from 'crypto';

export interface OrderCreateDto {
  orderNumber: number;
  numbers: number;
  clientId: string;
  productsId?: string[];
}

export interface IOrder {
  id: string;
  orderNumber: number;
  numbers: number;
  clientId: string;
  productsId: string[];
}

export class Order implements IOrder {
  public id: string;
  public orderNumber: number;
  public numbers: number;
  public clientId: string;
  public productsId: string[];

  constructor(data: OrderCreateDto) {
    this.id = randomUUID();
    this.orderNumber = data.orderNumber;
    this.numbers = data.numbers;
    this.clientId = data.clientId;
    this.productsId = data.productsId ?? [];
  }
}
