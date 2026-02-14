from sqlmodel import Session, select
from datetime import datetime, timedelta
import jwt
from jwt.exceptions import InvalidTokenError
from passlib.context import CryptContext
import os

from ..models import User


class AuthService:
    def __init__(self, session: Session):
        self.session = session
        self.secret_key = os.getenv("BETTER_AUTH_SECRET", "your-default-secret-key-change-this")
        self.algorithm = "HS256"
        self.access_token_expire_minutes = 60 * 24 * 7  # 7 days
        self.pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

    def verify_password(self, plain_password: str, hashed_password: str) -> bool:
        return self.pwd_context.verify(plain_password, hashed_password)

    def get_password_hash(self, password: str) -> str:
        return self.pwd_context.hash(password)

    def create_access_token(self, data: dict) -> str:
        to_encode = data.copy()
        expire = datetime.utcnow() + timedelta(minutes=self.access_token_expire_minutes)
        to_encode.update({"exp": expire})
        encoded_jwt = jwt.encode(to_encode, self.secret_key, algorithm=self.algorithm)
        return encoded_jwt

    def verify_token(self, token: str) -> dict:
        try:
            payload = jwt.decode(token, self.secret_key, algorithms=[self.algorithm])
            user_id: str = payload.get("user_id")
            if user_id is None:
                raise ValueError("Could not validate credentials")
            return payload
        except InvalidTokenError:
            raise ValueError("Could not validate credentials")

    def authenticate_user(self, email: str, password: str) -> User:
        # Find user by email
        user = self.session.exec(select(User).where(User.email == email)).first()
        if not user or not self.verify_password(password, user.hashed_password):
            return None
        return user

    def get_user_by_email(self, email: str) -> User:
        return self.session.exec(select(User).where(User.email == email)).first()

    def create_user(self, email: str, name: str, password: str) -> User:
        # Check if user already exists
        existing_user = self.session.exec(select(User).where(User.email == email)).first()
        if existing_user:
            raise ValueError("User with this email already exists")
        
        # Hash the password
        hashed_password = self.get_password_hash(password)
        
        # Create new user
        user = User(email=email, name=name, hashed_password=hashed_password)
        self.session.add(user)
        self.session.commit()
        self.session.refresh(user)
        return user