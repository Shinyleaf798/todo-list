import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { TodoService } from './todo.service';

@Resolver('Todo')
export class TodoResolver {
  constructor(private readonly todoService: TodoService) {}

  @Query('todos')
  findAll() {
    return this.todoService.findAll();
  }

  @Query('todo')
  findOne(@Args('id') id: number) {
    return this.todoService.findOne(id);
  }

  @Query('tags')
  findTags() {
    return this.todoService.findTags();
  }

  @Mutation('createTodo')
  create(
    @Args('input')
    input: {
      title: string;
      description?: string | null;
      tagId?: number | null;
      urgent?: boolean | null;
    },
  ) {
    return this.todoService.create(input);
  }

  @Mutation('updateTodo')
  update(
    @Args('id') id: number,
    @Args('input')
    input: {
      title?: string | null;
      description?: string | null;
      completed?: boolean | null;
      tagId?: number | null;
      urgent?: boolean | null;
    },
  ) {
    return this.todoService.update(id, input);
  }

  @Mutation('deleteTodo')
  remove(@Args('id') id: number) {
    return this.todoService.remove(id);
  }

  @Mutation('createTag')
  createTag(@Args('input') input: { name: string }) {
    return this.todoService.createTag(input);
  }

  @Mutation('deleteTag')
  removeTag(@Args('id') id: number) {
    return this.todoService.removeTag(id);
  }
}
