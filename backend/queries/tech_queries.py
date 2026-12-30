# backend/queries/tech_queries.py
from models.techs import Techs
from models.tech_branches import TechBranches
from models.translations import translate
from queries.lookup import by_id_or_name
from flask_restx import abort

class TechsQueries:
    # NULL rates sort last, then highest rate first, then name.
    _order = (Techs.rate.is_(None), Techs.rate.desc(), Techs.name)

    @staticmethod
    def get_all_techs():
        """Returns every tech."""
        return Techs.query.order_by(*TechsQueries._order).all()

    @staticmethod
    def get_techs_by_branch(branch):
        """Returns the techs classified under the given branch id or (English) name."""
        found = by_id_or_name(TechBranches, branch)
        if not found:
            abort(404, "The tech branch does not exist in the system")

        return (
            Techs.query
            .join(Techs.branches)
            .filter(TechBranches.id == found.id)
            .order_by(*TechsQueries._order)
            .all()
        )

    @staticmethod
    def get_all_branches():
        """Returns every tech branch, alphabetically in the requested language."""
        return sorted(TechBranches.query.all(), key=lambda b: translate(b, 'name').casefold())
