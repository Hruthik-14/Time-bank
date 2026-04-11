from sqlalchemy.orm import Session
import models, schemas
from security import get_password_hash

def get_user_by_username(db: Session, username: str):
    return db.query(models.User).filter(models.User.username == username).first()

def get_user_by_id(db: Session, id: int):
    return db.query(models.User).filter(models.User.id == id).first()

def create_user(db: Session, user: schemas.UserCreate):
    hashed_password = get_password_hash(user.password)
    db_user = models.User(username=user.username, hashed_password=hashed_password, skills=user.skills, balance=0)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def get_posts(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Post).order_by(models.Post.created_at.desc()).offset(skip).limit(limit).all()

def create_post(db: Session, post: schemas.PostCreate, user_id: int):
    db_post = models.Post(**post.model_dump(), owner_id=user_id)
    db.add(db_post)
    db.commit()
    db.refresh(db_post)
    return db_post

def create_transaction(db: Session, sender_id: int, transaction: schemas.TransactionCreate):
    db_transaction = models.Transaction(
        sender_id=sender_id,
        receiver_id=transaction.receiver_id,
        hours=transaction.hours,
        description=transaction.description
    )
    
    sender = get_user_by_id(db, sender_id)
    receiver = get_user_by_id(db, transaction.receiver_id)
    
    sender.balance -= transaction.hours
    receiver.balance += transaction.hours
    
    db.add(db_transaction)
    db.commit()
    db.refresh(db_transaction)
    return db_transaction

def get_transactions_for_user(db: Session, user_id: int):
    return db.query(models.Transaction).filter((models.Transaction.sender_id == user_id) | (models.Transaction.receiver_id == user_id)).order_by(models.Transaction.timestamp.desc()).all()
