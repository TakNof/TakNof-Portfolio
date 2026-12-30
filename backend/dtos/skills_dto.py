from flask_restx import Namespace, fields
from models.translations import translated

class SkillsDto:
    api = Namespace('skills', description='Skills operations')

    skill_response = api.model('SkillResponse', {
        'id': fields.Integer(description='Skill ID'),
        'name': fields.String(attribute=translated('name'), description='Skill name')
    })