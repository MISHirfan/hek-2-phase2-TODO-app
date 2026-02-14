from sqlmodel import Session, select
from typing import List, Optional
from datetime import datetime

from ..models import Task, User


class TaskService:
    def __init__(self, session: Session):
        self.session = session

    def get_tasks(self, user_id: str, status: Optional[str] = "all", sort: Optional[str] = "created_date", order: Optional[str] = "desc") -> List[Task]:
        query = select(Task).where(Task.user_id == user_id)

        # Apply status filter
        if status == "pending":
            query = query.where(Task.completed == False)
        elif status == "completed":
            query = query.where(Task.completed == True)

        # Apply sorting
        if sort == "title":
            if order == "asc":
                query = query.order_by(Task.title.asc())
            else:
                query = query.order_by(Task.title.desc())
        elif sort == "created_date":
            if order == "asc":
                query = query.order_by(Task.created_at.asc())
            else:
                query = query.order_by(Task.created_at.desc())

        return self.session.exec(query).all()

    def get_task(self, task_id: int, user_id: str) -> Optional[Task]:
        task = self.session.get(Task, task_id)
        if task and task.user_id == user_id:
            return task
        return None

    def create_task(self, user_id: str, title: str, description: Optional[str] = None, completed: bool = False) -> Task:
        task = Task(
            user_id=user_id,
            title=title,
            description=description,
            completed=completed
        )
        self.session.add(task)
        self.session.commit()
        self.session.refresh(task)
        return task

    def update_task(self, task_id: int, user_id: str, title: Optional[str] = None, description: Optional[str] = None, completed: Optional[bool] = None) -> Optional[Task]:
        task = self.session.get(Task, task_id)
        if not task or task.user_id != user_id:
            return None

        # Update task fields if provided
        if title is not None:
            task.title = title
        if description is not None:
            task.description = description
        if completed is not None:
            task.completed = completed

        task.updated_at = datetime.utcnow()
        self.session.add(task)
        self.session.commit()
        self.session.refresh(task)
        return task

    def delete_task(self, task_id: int, user_id: str) -> bool:
        task = self.session.get(Task, task_id)
        if not task or task.user_id != user_id:
            return False

        self.session.delete(task)
        self.session.commit()
        return True

    def toggle_task_completion(self, task_id: int, user_id: str, completed: bool) -> Optional[Task]:
        task = self.session.get(Task, task_id)
        if not task or task.user_id != user_id:
            return None

        task.completed = completed
        task.updated_at = datetime.utcnow()
        self.session.add(task)
        self.session.commit()
        self.session.refresh(task)
        return task