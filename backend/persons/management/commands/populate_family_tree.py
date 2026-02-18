import random
from datetime import date, timedelta

from django.core.management.base import BaseCommand
from django.db import transaction
from persons.models import Person

NUM_FAMILIES = 5
TARGET_DEPTH = 31
CHILD_COUNTS = [1, 2, 3]
CHILD_WEIGHTS = (80, 15, 5)

FAMILY_SURNAMES = ["Smith", "Jones", "Brown", "Wilson", "Taylor"]

FIRST_NAMES = [
    "Albert",
    "Alfred",
    "Alison",
    "Andrew",
    "Angela",
    "Arthur",
    "Barbara",
    "Barry",
    "Bernard",
    "Betty",
    "Beverly",
    "Brian",
    "Carol",
    "Caroline",
    "Catherine",
    "Charles",
    "Charlotte",
    "Christine",
    "Christopher",
    "Claire",
    "Colin",
    "Daniel",
    "David",
    "Deborah",
    "Dennis",
    "Derek",
    "Diana",
    "Donald",
    "Dorothy",
    "Douglas",
    "Edward",
    "Elizabeth",
    "Emily",
    "Eric",
    "Evelyn",
    "Frances",
    "Francis",
    "Frederick",
    "Geoffrey",
    "George",
    "Gerald",
    "Gloria",
    "Gordon",
    "Graham",
    "Harold",
    "Harry",
    "Helen",
    "Henry",
    "Herbert",
    "Howard",
    "Hugh",
    "Janet",
    "Janice",
    "Jeffrey",
    "Jennifer",
    "Jeremy",
    "Joan",
    "Joanne",
    "John",
    "Jonathan",
    "Joseph",
    "Joyce",
    "Judith",
    "Julian",
    "Karen",
    "Katherine",
    "Keith",
    "Kenneth",
    "Kevin",
    "Laura",
    "Lawrence",
    "Leonard",
    "Leslie",
    "Linda",
    "Lisa",
    "Margaret",
    "Martin",
    "Mary",
    "Matthew",
    "Maurice",
    "Michael",
    "Michelle",
    "Monica",
    "Nancy",
    "Natalie",
    "Nicholas",
    "Nicole",
    "Norman",
    "Pamela",
    "Patricia",
    "Patrick",
    "Paul",
    "Peter",
    "Philip",
    "Rachel",
    "Raymond",
    "Rebecca",
    "Richard",
    "Robert",
    "Roger",
    "Ronald",
    "Rose",
    "Roy",
    "Russell",
    "Ruth",
    "Sandra",
    "Sarah",
    "Sharon",
    "Sheila",
    "Simon",
    "Stanley",
    "Stephen",
    "Steven",
    "Stuart",
    "Susan",
    "Teresa",
    "Thomas",
    "Timothy",
    "Trevor",
    "Victoria",
    "Walter",
    "Wendy",
    "William",
    "Yvonne",
    "Zachary",
    "Adrian",
    "Agnes",
    "Amber",
    "Audrey",
    "Beatrice",
    "Brendan",
    "Bridget",
    "Clifford",
    "Clive",
    "Cyril",
    "Daphne",
    "Edmund",
    "Edna",
    "Eileen",
    "Eleanor",
    "Enid",
    "Ernest",
    "Ethel",
    "Eunice",
    "Felix",
    "Freda",
    "Giles",
    "Gladys",
    "Gwendolyn",
    "Harriet",
    "Hilda",
    "Horace",
    "Irene",
    "Iris",
    "Jack",
    "Jacqueline",
    "James",
    "Jasmine",
    "Jean",
    "Lionel",
    "Mabel",
    "Malcolm",
    "Marjorie",
    "Mildred",
    "Nigel",
    "Nora",
    "Norma",
    "Oliver",
    "Oswald",
    "Percy",
    "Phyllis",
    "Reginald",
    "Rodney",
    "Rosemary",
    "Rupert",
    "Selina",
    "Sylvia",
    "Vera",
    "Violet",
    "Vivian",
    "Wilfred",
    "Winifred",
    "Neville",
    "Clive",
]


def _birth_date(generation):
    base = date(1920, 1, 1)
    return base + timedelta(days=(generation * 25 * 365))


def _create_descendants(parent, depth, generation, next_id, surname):
    if depth <= 0:
        return
    num_children = random.choices(CHILD_COUNTS, weights=CHILD_WEIGHTS, k=1)[0]
    for _ in range(num_children):
        n = next_id[0]
        next_id[0] += 1
        birth = _birth_date(generation)
        child = Person.objects.create(
            identity_number=f"ID{n:04d}",
            name=FIRST_NAMES[(n - 1) % len(FIRST_NAMES)],
            surname=surname,
            birth_date=birth,
            father=parent,
            mother=None,
        )
        _create_descendants(child, depth - 1, generation + 1, next_id, surname)


class Command(BaseCommand):
    help = "Populate Person with test data (5 root families, 30+ depth, randomized 1–4 children per parent)."

    def add_arguments(self, parser):
        parser.add_argument(
            "--clear",
            action="store_true",
            help="Delete existing persons before creating new ones.",
        )
        parser.add_argument(
            "--seed",
            type=int,
            default=None,
            metavar="N",
            help="Random seed for reproducible data (omit for different data each run).",
        )

    def handle(self, *args, **options):
        if options["clear"]:
            n = Person.objects.count()
            Person.objects.all().delete()
            self.stdout.write(self.style.WARNING(f"Deleted {n} existing persons."))

        if Person.objects.exists():
            self.stdout.write(
                self.style.WARNING("Persons already exist. Use --clear to replace.")
            )
            return

        if options.get("seed") is not None:
            random.seed(options["seed"])

        with transaction.atomic():
            next_id = [1]
            for family_idx in range(NUM_FAMILIES):
                surname = FAMILY_SURNAMES[family_idx]

                n0 = next_id[0]
                next_id[0] += 1
                root0 = Person.objects.create(
                    identity_number=f"ID{n0:04d}",
                    name=FIRST_NAMES[(n0 - 1) % len(FIRST_NAMES)],
                    surname=surname,
                    birth_date=_birth_date(0),
                    father=None,
                    mother=None,
                )

                n1 = next_id[0]
                next_id[0] += 1
                root1 = Person.objects.create(
                    identity_number=f"ID{n1:04d}",
                    name=FIRST_NAMES[(n1 - 1) % len(FIRST_NAMES)],
                    surname=surname,
                    birth_date=_birth_date(0),
                    father=None,
                    mother=None,
                )

                _create_descendants(root0, TARGET_DEPTH, 1, next_id, surname)

                for _ in range(3):
                    n = next_id[0]
                    next_id[0] += 1
                    child = Person.objects.create(
                        identity_number=f"ID{n:04d}",
                        name=FIRST_NAMES[(n - 1) % len(FIRST_NAMES)],
                        surname=surname,
                        birth_date=_birth_date(1),
                        father=root1,
                        mother=None,
                    )
                    grand = next_id[0]
                    next_id[0] += 1
                    Person.objects.create(
                        identity_number=f"ID{grand:04d}",
                        name=FIRST_NAMES[(grand - 1) % len(FIRST_NAMES)],
                        surname=surname,
                        birth_date=_birth_date(2),
                        father=child,
                        mother=None,
                    )

            total = Person.objects.count()
        self.stdout.write(
            self.style.SUCCESS(
                f"Created {total} persons (5 root families, {TARGET_DEPTH} depth, branching). "
                f"IdentityNumbers ID0001–ID{total:04d}. Search is case-insensitive."
            )
        )
