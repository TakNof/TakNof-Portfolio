# backend/queries/lookup.py
def by_id_or_name(model, value):
    """Finds a row by id ('8') or by its English name ('Web Development')."""
    if value.isdigit():
        return model.query.get(int(value))
    return model.query.filter_by(name=value).first()
