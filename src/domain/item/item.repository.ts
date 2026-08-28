import type { Item } from "./item.entity";

export interface ItemWriteData {
	name: string;
	description?: string;
	price: number;
	stock: number;
}

export interface ItemRepository {
	findAll(): Promise<Item[]>;
	findById(id: number): Promise<Item | null>;
	create(data: ItemWriteData): Promise<Item>;
	update(id: number, data: ItemWriteData): Promise<Item>;
	remove(id: number): Promise<void>;
}
