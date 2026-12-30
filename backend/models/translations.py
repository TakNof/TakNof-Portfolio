# backend/models/translations.py
from flask import has_request_context, request
from extensions import db

# English lives in the main tables. Every other language has one row per item here,
# e.g. project_translations (id_project=1, lang='es', title='...').
# A missing row or an empty field falls back to English.
DEFAULT_LANG = 'en'


def _table(class_name, table, owner_table, owner_id, **columns):
    """A translation table: primary key (owner id, lang) plus the translated texts."""
    return type(class_name, (db.Model,), {
        '__tablename__': table,
        'owner_id': db.Column(owner_id, db.Integer, db.ForeignKey(f'{owner_table}.{owner_id}'), primary_key=True),
        'lang': db.Column(db.String(5), primary_key=True),
        **columns,
    })


ProjectTranslations = _table(
    'ProjectTranslations', 'project_translations', 'projects', 'id_project',
    title=db.Column(db.String(100)), short_desc=db.Column(db.String(500)))

ProjectDetailTranslations = _table(
    'ProjectDetailTranslations', 'project_detail_translations', 'project_details', 'id_project_detail',
    title=db.Column(db.String(100)), info=db.Column(db.Text))

CategoryTranslations = _table(
    'CategoryTranslations', 'category_translations', 'categories', 'id_category',
    name=db.Column(db.String(50)))

SkillTranslations = _table(
    'SkillTranslations', 'skill_translations', 'skills', 'id_skill',
    name=db.Column(db.String(50)))

TechBranchTranslations = _table(
    'TechBranchTranslations', 'tech_branch_translations', 'tech_branches', 'id_tech_branch',
    name=db.Column(db.String(50)))


def translations_of(class_name):
    """The `translations` relationship of a translatable model."""
    return db.relationship(class_name, lazy='selectin', cascade='all, delete-orphan')


def translate(item, field):
    """`item.field` in the language of the request (?lang=es), or in English."""
    lang = request.args.get('lang', DEFAULT_LANG) if has_request_context() else DEFAULT_LANG
    if lang != DEFAULT_LANG:
        for row in item.translations:
            if row.lang == lang and getattr(row, field):
                return getattr(row, field)
    return getattr(item, field)


def translated(field):
    """For DTOs: fields.String(attribute=translated('title'))"""
    return lambda item: translate(item, field)
