import type { ItemRepository } from "@domain/item/item.repository";

export class ListItemsUseCase {
	constructor(private readonly itemRepository: ItemRepository) {}

	execute() {
		return this.itemRepository.findAll();
	}
}
