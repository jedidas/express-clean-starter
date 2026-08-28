import { CreateItemUseCase } from "@application/item/create-item.use-case";
import { DeleteItemUseCase } from "@application/item/delete-item.use-case";
import { GetItemUseCase } from "@application/item/get-item.use-case";
import { ListItemsUseCase } from "@application/item/list-items.use-case";
import { UpdateItemUseCase } from "@application/item/update-item.use-case";
import { PrismaItemRepository } from "@infrastructure/repositories/prisma-item.repository";

const itemRepository = new PrismaItemRepository();

export const container = {
	listItems: new ListItemsUseCase(itemRepository),
	getItem: new GetItemUseCase(itemRepository),
	createItem: new CreateItemUseCase(itemRepository),
	updateItem: new UpdateItemUseCase(itemRepository),
	deleteItem: new DeleteItemUseCase(itemRepository),
};
