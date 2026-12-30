from extensions import db
from models.translations import translations_of

class Skills(db.Model):
    id = db.Column('id_skill', db.Integer, primary_key=True)
    name = db.Column(db.String(50), nullable=False, unique=True)
    translations = translations_of('SkillTranslations')