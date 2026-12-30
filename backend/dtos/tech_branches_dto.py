from flask_restx import Namespace, fields
from models.translations import translated

class TechBranchesDto:
    api = Namespace('tech-branches', description='Tech branch operations')

    branch_response = api.model('TechBranchResponse', {
        'id': fields.Integer(description='Branch ID'),
        'name': fields.String(attribute=translated('name'), description='Branch name'),
    })
