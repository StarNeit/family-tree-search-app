import re
from typing import Any, Optional

from django.db.models import Q

from .models import Person


def get_next_identity_number() -> str:
    last = Person.objects.select_for_update().order_by("-id").first()
    if last is None:
        return "ID0001"
    match = re.match(r"^ID\s*(\d+)$", (last.identity_number or "").strip(), re.IGNORECASE)
    if not match:
        return "ID0001"
    n = int(match.group(1))
    return f"ID{n + 1:04d}"


def get_descendants_tree(
    person: Person, max_depth: Optional[int] = None
) -> tuple[dict[str, Any], bool]:
    if max_depth is not None and max_depth <= 0:
        has_children = Person.objects.filter(
            Q(father=person) | Q(mother=person)
        ).exists()
        return _person_node(person, []), has_children

    children_qs = Person.objects.filter(Q(father=person) | Q(mother=person)).order_by(
        "birth_date", "surname", "name"
    )

    children = []
    any_has_more = False
    next_depth = (max_depth - 1) if max_depth is not None else None
    for child in children_qs:
        child_tree, child_has_more = get_descendants_tree(child, max_depth=next_depth)
        children.append(child_tree)
        any_has_more = any_has_more or child_has_more

    return _person_node(person, children), any_has_more


def _person_node(person: Person, children: list[dict]) -> dict[str, Any]:
    return {
        "id": person.id,
        "identity_number": person.identity_number,
        "name": person.name,
        "surname": person.surname,
        "birth_date": person.birth_date.isoformat() if person.birth_date else None,
        "father_id": person.father_id,
        "mother_id": person.mother_id,
        "children": children,
    }


def get_root_ascendant(person: Person) -> Optional[Person]:
    current = person
    visited = set()
    while current:
        if current.id in visited:
            break
        visited.add(current.id)
        next_node = current.father or current.mother
        if next_node is None:
            return current
        current = next_node
    return current
