from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import SessionLocal
from models import User
from utils.auth import hash_password, verify_password, create_token

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/register")
def register(data: dict, db: Session = Depends(get_db)):

    if db.query(User).filter(User.username == data["username"]).first():
        raise HTTPException(400, "User exists")

    user = User(
        username=data["username"],
        password=hash_password(data["password"])
    )

    db.add(user)
    db.commit()

    return {"msg": "created"}


@router.post("/login")
def login(data: dict, db: Session = Depends(get_db)):

    user = db.query(User).filter(User.username == data["username"]).first()

    if not user or not verify_password(data["password"], user.password):
        raise HTTPException(401, "invalid credentials")

    role = user.roles[0].name if user.roles else "User"

    token = create_token({
        "sub": user.username,
        "role": role,
        "permissions": []
    })

    return {"token": token}