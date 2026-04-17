import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TodoService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.todo.findMany();
  }

  async findOne(id: number) {
    const todo = await this.prisma.todo.findUnique({
      where: { id },
    });

    if (!todo) {
      throw new NotFoundException(`Todo with id ${id} was not found`);
    }

    return todo;
  }

  create(input: { title: string; description?: string | null }) {
    const title = this.validateTitle(input.title);

    return this.prisma.todo.create({
      data: {
        title,
        description: input.description,
      },
    });
  }

  async update(
    id: number,
    input: {
      title?: string | null;
      description?: string | null;
      completed?: boolean | null;
    },
  ) {
    const title =
      input.title === null || input.title === undefined
        ? undefined
        : this.validateTitle(input.title);

    try {
      return await this.prisma.todo.update({
        where: { id },
        data: {
          title,
          description:
            input.description === undefined ? undefined : input.description,
          completed: input.completed ?? undefined,
        },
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

  private validateTitle(title: string): string {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      throw new BadRequestException('Todo title must not be empty');
    }

    return trimmedTitle;
  }
}
