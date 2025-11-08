import asyncio
from routes import auth_routes
from models import UserLogin

async def test_admin_login():
    creds = UserLogin(email="rakesh@gmail.com", password="Rakesh@1234")
    res = await auth_routes.login(creds)
    print(res)

if __name__ == '__main__':
    asyncio.run(test_admin_login())
