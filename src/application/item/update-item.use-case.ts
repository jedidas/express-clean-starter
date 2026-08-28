import type { ItemRepository } from "@domain/item/item.repository";

import type { ItemInput } from "./item.schema";

export class UpdateItemUseCase {
	constructor(private readonly itemRepository: ItemRepository) {}

	execute(id: number, data: ItemInput) {
		return this.itemRepository.update(id, data);
	}
}
