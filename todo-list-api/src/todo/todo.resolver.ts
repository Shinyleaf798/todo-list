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

  @Mutation('createTodo')
  create(@Args('input') input: { title: string; description?: string | null }) {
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
    },
  ) {
    return this.todoService.update(id, input);
  }

  @Mutation('deleteTodo')
  remove(@Args('id') id: number) {
    return this.todoService.remove(id);
  }
}
