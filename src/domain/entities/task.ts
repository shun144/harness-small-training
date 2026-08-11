import type { TaskDescription } from "@/domain/value-objects/task-description";
import type { TaskId } from "@/domain/value-objects/task-id";
import type { TaskStatus } from "@/domain/value-objects/task-status";
import type { TaskTitle } from "@/domain/value-objects/task-title";

interface TaskProps {
  id: TaskId;
  title: TaskTitle;
  description: TaskDescription;
  status: TaskStatus;
  createdAt: Date;
  updatedAt: Date;
}

export class Task {
  private readonly props: TaskProps;

  private constructor(props: TaskProps) {
    this.props = props;
  }

  static create(props: TaskProps): Task {
    return new Task(props);
  }

  get id(): TaskId {
    return this.props.id;
  }

  get title(): TaskTitle {
    return this.props.title;
  }

  get description(): TaskDescription {
    return this.props.description;
  }

  get status(): TaskStatus {
    return this.props.status;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  withTitle(title: TaskTitle): Task {
    return new Task({ ...this.props, title, updatedAt: new Date() });
  }

  withDescription(description: TaskDescription): Task {
    return new Task({ ...this.props, description, updatedAt: new Date() });
  }

  withStatus(status: TaskStatus): Task {
    return new Task({ ...this.props, status, updatedAt: new Date() });
  }
}
