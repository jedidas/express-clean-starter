import type { ItemRepository } from "@domain/item/item.repository";

export class DeleteItemUseCase {
	constructor(private readonly itemRepository: ItemRepository) {}

	execute(id: number) {
		return this.itemRepository.remove(id);
	}
}
