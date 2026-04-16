import { randomUUID } from 'crypto';

// Интерфейс для создания клиента (без id)
export interface ClientCreateDto {
  fullName: string;
  address: string;
  numberPhone: number;
  bonusCard?: boolean;
}

// Интерфейс клиента
export interface IClient {
  id: string;
  fullName: string;
  address: string;
  numberPhone: number;
  bonusCard: boolean;
}

// Класс клиента с автогенерацией id
export class Client implements IClient {
  public id: string;
  public fullName: string;
  public address: string;
  public numberPhone: number;
  public bonusCard: boolean;

  constructor(data: ClientCreateDto) {
    this.id = randomUUID();
    this.fullName = data.fullName;
    this.address = data.address;
    this.numberPhone = data.numberPhone;
    this.bonusCard = data.bonusCard ?? false;
  }
}
