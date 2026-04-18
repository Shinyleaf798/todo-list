import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TodoService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.todo.findMany({
      include: { tag: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const todo = await this.prisma.todo.findUnique({
      include: { tag: true },
      where: { id },
    });

    if (!todo) {
      throw new NotFoundException(`Todo with id ${id} was not found`);
    }

    return todo;
  }

  findTags() {
    return this.prisma.tag.findMany({
      orderBy: { name: 'asc' },
    });
  }

  create(input: {
    title: string;
    description?: string | null;
    tagId?: number | null;
    urgent?: boolean | null;
  }) {
    const title = this.validateTitle(input.title);

    return this.prisma.todo.create({
      data: {
        title,
        description: input.description,
        tagId: input.tagId ?? undefined,
        urgent: input.urgent ?? false,
      },
      include: { tag: true },
    });
  }

  createTag(input: { name: string }) {
    const name = this.validateTagName(input.name);

    return this.prisma.tag.create({
      data: { name },
    });
  }

  async removeTag(id: number) {
    try {
      return await this.prisma.tag.delete({
        where: { id },
      });
    } catch (error) {
      this.handleTagNotFoundError(error, id);
    }
  }

  async update(
    id: number,
    input: {
      title?: string | null;
      description?: string | null;
      completed?: boolean | null;
      tagId?: number | null;
      urgent?: boolean | null;
    },
  ) {
    const title =
      input.title === null || input.title === undefined
        ? undefined
        : this.validateTitle(input.title);

    try {
      const currentTodo =
        input.completed === undefined || input.completed === null
          ? null
          : await this.findOne(id);

      return await this.prisma.todo.update({
        where: { id },
        data: {
          title,
          description:
            input.description === undefined ? undefined : input.description,
          completed: input.completed ?? undefined,
          tagId: input.tagId === undefined ? undefined : input.tagId,
          urgent: input.urgent ?? undefined,
          completedAt:
            input.completed === undefined || input.completed === null
              ? undefined
              : input.completed
                ? currentTodo?.completedAt ?? new Date()
                : null,
        },
        include: { tag: true },
      });
    } catch (error) {
      this.handleNotFoundError(error, id);
    }
  }

  async remove(id: number) {
    try {
      return await this.prisma.todo.delete({
        where: { id },
      });
    } catch (error) {
      this.handleNotFoundError(error, id);
    }
  }

  private handleNotFoundError(error: unknown, id: number): never {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2025' // Record not found
    ) {
      throw new NotFoundException(`Todo with id ${id} was not found`);
    }

    throw error;
  }

  private handleTagNotFoundError(error: unknown, id: number): never {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2025'
    ) {
      throw new NotFoundException(`Tag with id ${id} was not found`);
    }

    throw error;
  }

  private validateTitle(title: string): string {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      throw new BadRequestException('Todo title must not be empty');
    }

    return trimmedTitle;
  }

  private validateTagName(name: string): string {
    const trimmedName = name.trim();

    if (!trimmedName) {
      throw new BadRequestException('Tag name must not be empty');
    }

    return trimmedName;
  }
}
