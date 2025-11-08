from fastapi import APIRouter, HTTPException, Depends
from database import services_collection, projects_collection, messages_collection, blogs_collection
from datetime import datetime
from bson.objectid import ObjectId
from auth import get_current_user
from routes.auth_routes import ADMIN_EMAIL

router = APIRouter()

# GET /api/services
@router.get('/services')
async def list_services():
    services = []
    async for s in services_collection.find():
        s['id'] = str(s.get('_id'))
        s.pop('_id', None)
        services.append(s)
    # If empty, return a small default set
    if not services:
        return [
            {
                'title': 'AI & Machine Learning',
                'description': 'Custom ML models and automation',
                'tags': ['AI', 'ML', 'Automation']
            },
            {
                'title': 'Cloud Infrastructure',
                'description': 'Scalable cloud architectures and migrations',
                'tags': ['AWS', 'Azure', 'GCP']
            }
        ]
    return services


# SERVICES CRUD - admin-only create/update/delete
@router.post('/services')
async def create_service(payload: dict, current_user_email: str = Depends(get_current_user)):
    if current_user_email != ADMIN_EMAIL:
        raise HTTPException(status_code=403, detail='Admin privileges required')

    now = datetime.utcnow()
    service_doc = {
        'title': payload.get('title') or payload.get('name'),
        'description': payload.get('description'),
        'features': payload.get('features', []),
        'color': payload.get('color'),
        'image': payload.get('image'),
        'tags': payload.get('tags', []),
        'created_at': now,
        'updated_at': now,
    }
    result = await services_collection.insert_one(service_doc)
    return {'message': 'Service created', 'id': str(result.inserted_id)}


@router.put('/services/{service_id}')
async def update_service(service_id: str, payload: dict, current_user_email: str = Depends(get_current_user)):
    if current_user_email != ADMIN_EMAIL:
        raise HTTPException(status_code=403, detail='Admin privileges required')

    update_fields = {}
    allowed = ['title', 'description', 'features', 'color', 'image', 'tags']
    for key in allowed:
        if key in payload:
            update_fields[key] = payload[key]

    if not update_fields:
        raise HTTPException(status_code=400, detail='No valid fields to update')

    update_fields['updated_at'] = datetime.utcnow()
    result = await services_collection.update_one({'_id': ObjectId(service_id)}, {'$set': update_fields})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail='Service not found')
    return {'message': 'Service updated'}


@router.delete('/services/{service_id}')
async def delete_service(service_id: str, current_user_email: str = Depends(get_current_user)):
    if current_user_email != ADMIN_EMAIL:
        raise HTTPException(status_code=403, detail='Admin privileges required')

    result = await services_collection.delete_one({'_id': ObjectId(service_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail='Service not found')
    return {'message': 'Service deleted'}

# GET /api/projects
@router.get('/projects')
async def list_projects():
    projects = []
    async for p in projects_collection.find():
        p['id'] = str(p.get('_id'))
        p.pop('_id', None)
        projects.append(p)
    if not projects:
        return [
            {
                'title': 'Sample Project A',
                'client': 'Client A',
                'description': 'A sample project stored in the DB.'
            }
        ]
    return projects


# PROJECTS CRUD - allow admin to create/update/delete projects
@router.post('/projects')
async def create_project(payload: dict, current_user_email: str = Depends(get_current_user)):
    if current_user_email != ADMIN_EMAIL:
        raise HTTPException(status_code=403, detail='Admin privileges required')

    now = datetime.utcnow()
    project_doc = {
        'title': payload.get('title'),
        'client': payload.get('client'),
        'category': payload.get('category'),
        'industry': payload.get('industry'),
        'description': payload.get('description'),
        'fullDescription': payload.get('fullDescription') or payload.get('description'),
        'technologies': payload.get('technologies', []),
        'image': payload.get('image'),
        'completionDate': payload.get('completionDate'),
        'featured': payload.get('featured', False),
        'rating': payload.get('rating', 0),
        'testimonial': payload.get('testimonial', ''),
        'outcomes': payload.get('outcomes', []),
        'teamSize': payload.get('teamSize'),
        'duration': payload.get('duration'),
        'tags': payload.get('tags', []),
        'created_at': now,
        'updated_at': now,
    }
    result = await projects_collection.insert_one(project_doc)
    return {'message': 'Project created', 'id': str(result.inserted_id)}


@router.put('/projects/{project_id}')
async def update_project(project_id: str, payload: dict, current_user_email: str = Depends(get_current_user)):
    if current_user_email != ADMIN_EMAIL:
        raise HTTPException(status_code=403, detail='Admin privileges required')

    update_fields = {}
    allowed = ['title','client','category','industry','description','fullDescription','technologies','image','completionDate','featured','rating','testimonial','outcomes','teamSize','duration','tags']
    for key in allowed:
        if key in payload:
            update_fields[key] = payload[key]

    if not update_fields:
        raise HTTPException(status_code=400, detail='No valid fields to update')

    update_fields['updated_at'] = datetime.utcnow()
    result = await projects_collection.update_one({'_id': ObjectId(project_id)}, {'$set': update_fields})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail='Project not found')
    return {'message': 'Project updated'}


@router.delete('/projects/{project_id}')
async def delete_project(project_id: str, current_user_email: str = Depends(get_current_user)):
    if current_user_email != ADMIN_EMAIL:
        raise HTTPException(status_code=403, detail='Admin privileges required')

    result = await projects_collection.delete_one({'_id': ObjectId(project_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail='Project not found')
    return {'message': 'Project deleted'}

# POST /api/contact
@router.post('/contact')
async def submit_contact(payload: dict):
    payload['submitted_at'] = datetime.utcnow()
    result = await messages_collection.insert_one(payload)
    return {'message': 'Contact saved', 'id': str(result.inserted_id)}


# GET /api/contact - admin only: list messages/inquiries
@router.get('/contact')
async def list_contacts(current_user_email: str = Depends(get_current_user)):
    # only admin can view messages
    if current_user_email != ADMIN_EMAIL:
        raise HTTPException(status_code=403, detail='Admin privileges required')

    msgs = []
    async for m in messages_collection.find().sort('submitted_at', -1):
        m['id'] = str(m.get('_id'))
        m.pop('_id', None)
        msgs.append(m)
    return msgs


# BLOGS
@router.get('/blogs')
async def list_blogs():
    blogs = []
    async for b in blogs_collection.find().sort('created_at', -1):
        b['id'] = str(b.get('_id'))
        b.pop('_id', None)
        blogs.append(b)
    return blogs


@router.post('/blogs')
async def create_blog(payload: dict, current_user_email: str = Depends(get_current_user)):
    # Only admin can create
    if current_user_email != ADMIN_EMAIL:
        raise HTTPException(status_code=403, detail='Admin privileges required')

    now = datetime.utcnow()
    blog_doc = {
        'title': payload.get('title'),
        'content': payload.get('content'),
        'author': payload.get('author') or current_user_email,
        'created_at': now,
        'updated_at': now
    }
    result = await blogs_collection.insert_one(blog_doc)
    return {'message': 'Blog created', 'id': str(result.inserted_id)}


@router.put('/blogs/{blog_id}')
async def update_blog(blog_id: str, payload: dict, current_user_email: str = Depends(get_current_user)):
    if current_user_email != ADMIN_EMAIL:
        raise HTTPException(status_code=403, detail='Admin privileges required')

    update_fields = {}
    if 'title' in payload:
        update_fields['title'] = payload['title']
    if 'content' in payload:
        update_fields['content'] = payload['content']
    if 'author' in payload:
        update_fields['author'] = payload['author']
    if not update_fields:
        raise HTTPException(status_code=400, detail='No valid fields to update')

    update_fields['updated_at'] = datetime.utcnow()

    result = await blogs_collection.update_one({'_id': ObjectId(blog_id)}, {'$set': update_fields})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail='Blog not found')
    return {'message': 'Blog updated'}


@router.delete('/blogs/{blog_id}')
async def delete_blog(blog_id: str, current_user_email: str = Depends(get_current_user)):
    if current_user_email != ADMIN_EMAIL:
        raise HTTPException(status_code=403, detail='Admin privileges required')

    result = await blogs_collection.delete_one({'_id': ObjectId(blog_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail='Blog not found')
    return {'message': 'Blog deleted'}
