import type { ItemRepository } from "@domain/item/item.repository";

import type { ItemInput } from "./item.schema";

export class CreateItemUseCase {
	constructor(private readonly itemRepository: ItemRepository) {}

	execute(data: ItemInput) {
		return this.itemRepository.create(data);
	}
}
