from fastapi import FastAPI

from database import Base, engine, SessionLocal
from models import Role, Permission
from routes import auth
from middleware import setup_cors

app = FastAPI()

# middleware
setup_cors(app)

# routes
app.include_router(auth.router)

# db init
Base.metadata.create_all(bind=engine)

def seed():
    db = SessionLocal()

    if db.query(Role).count() == 0:

        p1 = Permission(name="manage_users")
        p2 = Permission(name="view_dashboard")
        p3 = Permission(name="view_production")
        p4 = Permission(name="update_production")

        admin = Role(name="Admin", permissions=[p1, p2, p3, p4])
        analyste = Role(name="Analyste_BI", permissions=[p2])
        prod = Role(name="Responsable_Production", permissions=[p3, p4])

        db.add_all([admin, analyste, prod, p1, p2, p3, p4])
        db.commit()

seed()