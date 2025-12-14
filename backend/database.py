from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# We replaced '@' with '%40' and '#' with '%23' in the password
SQLALCHEMY_DATABASE_URL = "mysql+pymysql://root:Sowmya%40%231406@localhost/intern_task_db"

engine = create_engine(SQLALCHEMY_DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()