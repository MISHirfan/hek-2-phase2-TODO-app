from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session
from typing import List, Optional

from ..models import Task
from ..deps import get_session
from ..services.task_service import TaskService

from pydantic import BaseModel
from datetime import datetime


router = APIRouter()


class TaskBase(BaseModel):
    title: str
    description: Optional[str] = None
    completed: bool = False


class TaskCreate(TaskBase):
    title: str
    description: Optional[str] = None
    completed: bool = False


class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    completed: Optional[bool] = None


class TaskCompletionUpdate(BaseModel):
    completed: bool


class UserResponse(BaseModel):
    id: str
    email: str
    name: str
    created_at: datetime


class TaskResponse(BaseModel):
    id: int
    user_id: str
    title: str
    description: Optional[str] = None
    completed: bool
    created_at: datetime
    updated_at: datetime


from ..deps import get_current_user


# Task endpoints
@router.get("/{user_id}/tasks", response_model=List[TaskResponse])
def get_tasks(
    user_id: str,
    current_user: str = Depends(get_current_user),
    session: Session = Depends(get_session),
    status: Optional[str] = "all",
    sort: Optional[str] = "created_date",
    order: Optional[str] = "desc"
):
    if user_id != current_user:
        raise HTTPException(status_code=403, detail="Access denied")
    
    task_service = TaskService(session)
    db_tasks = task_service.get_tasks(user_id, status, sort, order)
    
    # Convert SQLModel objects to Pydantic response models
    return [
        TaskResponse(
            id=task.id,
            user_id=task.user_id,
            title=task.title,
            description=task.description,
            completed=task.completed,
            created_at=task.created_at,
            updated_at=task.updated_at
        )
        for task in db_tasks
    ]


@router.post("/{user_id}/tasks", response_model=TaskResponse)
def create_task(
    user_id: str,
    task: TaskCreate,
    current_user: str = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    if user_id != current_user:
        raise HTTPException(status_code=403, detail="Access denied")
    
    task_service = TaskService(session)
    db_task = task_service.create_task(
        user_id=user_id,
        title=task.title,
        description=task.description,
        completed=task.completed
    )
    
    # Convert SQLModel object to Pydantic response model
    return TaskResponse(
        id=db_task.id,
        user_id=db_task.user_id,
        title=db_task.title,
        description=db_task.description,
        completed=db_task.completed,
        created_at=db_task.created_at,
        updated_at=db_task.updated_at
    )


@router.get("/{user_id}/tasks/{task_id}", response_model=TaskResponse)
def get_task(
    user_id: str,
    task_id: int,
    current_user: str = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    if user_id != current_user:
        raise HTTPException(status_code=403, detail="Access denied")
    
    task_service = TaskService(session)
    db_task = task_service.get_task(task_id, user_id)
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    # Convert SQLModel object to Pydantic response model
    return TaskResponse(
        id=db_task.id,
        user_id=db_task.user_id,
        title=db_task.title,
        description=db_task.description,
        completed=db_task.completed,
        created_at=db_task.created_at,
        updated_at=db_task.updated_at
    )


@router.put("/{user_id}/tasks/{task_id}", response_model=TaskResponse)
def update_task(
    user_id: str,
    task_id: int,
    task_update: TaskUpdate,
    current_user: str = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    if user_id != current_user:
        raise HTTPException(status_code=403, detail="Access denied")
    
    task_service = TaskService(session)
    db_task = task_service.update_task(
        task_id=task_id,
        user_id=user_id,
        title=task_update.title,
        description=task_update.description,
        completed=task_update.completed
    )
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    # Convert SQLModel object to Pydantic response model
    return TaskResponse(
        id=db_task.id,
        user_id=db_task.user_id,
        title=db_task.title,
        description=db_task.description,
        completed=db_task.completed,
        created_at=db_task.created_at,
        updated_at=db_task.updated_at
    )


@router.delete("/{user_id}/tasks/{task_id}")
def delete_task(
    user_id: str,
    task_id: int,
    current_user: str = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    if user_id != current_user:
        raise HTTPException(status_code=403, detail="Access denied")
    
    task_service = TaskService(session)
    success = task_service.delete_task(task_id, user_id)
    if not success:
        raise HTTPException(status_code=404, detail="Task not found")
    
    return {"message": "Task deleted successfully"}


@router.patch("/{user_id}/tasks/{task_id}/complete", response_model=TaskResponse)
def toggle_task_completion(
    user_id: str,
    task_id: int,
    task_update: TaskCompletionUpdate,
    current_user: str = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    if user_id != current_user:
        raise HTTPException(status_code=403, detail="Access denied")

    task_service = TaskService(session)
    db_task = task_service.toggle_task_completion(task_id, user_id, task_update.completed)
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")

    # Convert SQLModel object to Pydantic response model
    return TaskResponse(
        id=db_task.id,
        user_id=db_task.user_id,
        title=db_task.title,
        description=db_task.description,
        completed=db_task.completed,
        created_at=db_task.created_at,
        updated_at=db_task.updated_at
    )