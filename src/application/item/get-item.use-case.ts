import type { ItemRepository } from "@domain/item/item.repository";

export class GetItemUseCase {
	constructor(private readonly itemRepository: ItemRepository) {}

	execute(id: number) {
		return this.itemRepository.findById(id);
	}
}
