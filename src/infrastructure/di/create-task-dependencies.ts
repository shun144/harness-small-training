import { CreateTaskUseCase } from "@/application/usecases/create-task-usecase";
import { DeleteTaskUseCase } from "@/application/usecases/delete-task-usecase";
import { GetTaskUseCase } from "@/application/usecases/get-task-usecase";
import { ListTasksUseCase } from "@/application/usecases/list-tasks-usecase";
import { UpdateTaskUseCase } from "@/application/usecases/update-task-usecase";
import { InMemoryTaskRepository } from "@/infrastructure/repositories/in-memory-task-repository";

export function createTaskDependencies() {
  const taskRepository = new InMemoryTaskRepository();
  return {
    createTaskUseCase: new CreateTaskUseCase(taskRepository),
    listTasksUseCase: new ListTasksUseCase(taskRepository),
    getTaskUseCase: new GetTaskUseCase(taskRepository),
    updateTaskUseCase: new UpdateTaskUseCase(taskRepository),
    deleteTaskUseCase: new DeleteTaskUseCase(taskRepository),
  };
}
