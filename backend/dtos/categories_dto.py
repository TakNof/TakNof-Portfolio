from flask_restx import Namespace, fields
from models.translations import translated

class CategoriesDto:
    api = Namespace('categories', description='Category operations')

    category_response = api.model('CategoryResponse', {
        'id': fields.Integer(description='Category ID'),
        'name': fields.String(attribute=translated('name'), description='Category name')
    })

    category_post = api.model('CategoryPost', {
        'name': fields.String(required=True, description='Category name')
    })