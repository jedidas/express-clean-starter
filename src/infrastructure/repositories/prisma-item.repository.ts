import type { Item } from "@domain/item/item.entity";
import type { ItemRepository, ItemWriteData } from "@domain/item/item.repository";

import { prisma } from "../database/prisma-client";

export class PrismaItemRepository implements ItemRepository {
	findAll(): Promise<Item[]> {
		return prisma.item.findMany({ orderBy: { createdAt: "desc" } });
	}

	findById(id: number): Promise<Item | null> {
		return prisma.item.findUnique({ where: { id } });
	}

	create(data: ItemWriteData): Promise<Item> {
		return prisma.item.create({ data });
	}

	update(id: number, data: ItemWriteData): Promise<Item> {
		return prisma.item.update({ where: { id }, data });
	}

	async remove(id: number): Promise<void> {
		await prisma.item.delete({ where: { id } });
	}
}
