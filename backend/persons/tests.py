from django.test import TestCase
from rest_framework.test import APIClient

from .models import Person
from .services import get_descendants_tree, get_next_identity_number, get_root_ascendant


class GetNextIdentityNumberTests(TestCase):
    def test_empty_database_returns_id0001(self):
        self.assertEqual(get_next_identity_number(), "ID0001")

    def test_after_last_person_increments(self):
        Person.objects.create(
            identity_number="ID0001",
            name="A",
            surname="B",
            birth_date=None,
            father=None,
            mother=None,
        )
        self.assertEqual(get_next_identity_number(), "ID0002")

    def test_after_id0999_returns_id1000(self):
        Person.objects.create(
            identity_number="ID0999",
            name="A",
            surname="B",
            birth_date=None,
            father=None,
            mother=None,
        )
        self.assertEqual(get_next_identity_number(), "ID1000")


class GetDescendantsTreeTests(TestCase):
    def test_single_person_no_children(self):
        person = Person.objects.create(
            identity_number="ID0001",
            name="Alice",
            surname="Smith",
            birth_date=None,
            father=None,
            mother=None,
        )
        tree, has_more = get_descendants_tree(person)
        self.assertEqual(tree["identity_number"], "ID0001")
        self.assertEqual(tree["name"], "Alice")
        self.assertEqual(tree["children"], [])
        self.assertFalse(has_more)

    def test_person_with_children_includes_them(self):
        root = Person.objects.create(
            identity_number="ID0001",
            name="Root",
            surname="X",
            birth_date=None,
            father=None,
            mother=None,
        )
        child = Person.objects.create(
            identity_number="ID0002",
            name="Child",
            surname="X",
            birth_date=None,
            father=root,
            mother=None,
        )
        tree, has_more = get_descendants_tree(root)
        self.assertEqual(len(tree["children"]), 1)
        self.assertEqual(tree["children"][0]["identity_number"], "ID0002")
        self.assertFalse(has_more)

    def test_max_depth_zero_returns_node_and_has_more_flag(self):
        root = Person.objects.create(
            identity_number="ID0001",
            name="Root",
            surname="X",
            birth_date=None,
            father=None,
            mother=None,
        )
        Person.objects.create(
            identity_number="ID0002",
            name="Child",
            surname="X",
            birth_date=None,
            father=root,
            mother=None,
        )
        tree, has_more = get_descendants_tree(root, max_depth=0)
        self.assertEqual(tree["children"], [])
        self.assertTrue(has_more)


class GetRootAscendantTests(TestCase):
    def test_person_with_no_parent_is_root(self):
        person = Person.objects.create(
            identity_number="ID0001",
            name="Root",
            surname="X",
            birth_date=None,
            father=None,
            mother=None,
        )
        self.assertEqual(get_root_ascendant(person), person)

    def test_person_with_father_chain_returns_top_ancestor(self):
        root = Person.objects.create(
            identity_number="ID0001",
            name="Root",
            surname="X",
            birth_date=None,
            father=None,
            mother=None,
        )
        child = Person.objects.create(
            identity_number="ID0002",
            name="Child",
            surname="X",
            birth_date=None,
            father=root,
            mother=None,
        )
        grandchild = Person.objects.create(
            identity_number="ID0003",
            name="Grandchild",
            surname="X",
            birth_date=None,
            father=child,
            mother=None,
        )
        self.assertEqual(get_root_ascendant(grandchild), root)
        self.assertEqual(get_root_ascendant(child), root)


class FamilyTreeAPITests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.root = Person.objects.create(
            identity_number="ID0001",
            name="Alice",
            surname="Smith",
            birth_date=None,
            father=None,
            mother=None,
        )

    def test_family_tree_get_returns_tree_and_has_more(self):
        response = self.client.get("/family-tree/", {"identity_number": "ID0001"})
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertIn("data", data)
        payload = data["data"]
        self.assertIn("tree", payload)
        self.assertIn("has_more_descendants", payload)
        self.assertEqual(payload["tree"]["identity_number"], "ID0001")

    def test_family_tree_get_accepts_depth_param(self):
        response = self.client.get(
            "/family-tree/", {"identity_number": "ID0001", "depth": "5"}
        )
        self.assertEqual(response.status_code, 200)

    def test_family_tree_get_400_when_person_not_found(self):
        response = self.client.get("/family-tree/", {"identity_number": "ID9999"})
        self.assertEqual(response.status_code, 400)

    def test_family_tree_get_400_when_identity_number_missing(self):
        response = self.client.get("/family-tree/", {})
        self.assertEqual(response.status_code, 400)


class RootAscendantAPITests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.root = Person.objects.create(
            identity_number="ID0001",
            name="Alice",
            surname="Smith",
            birth_date=None,
            father=None,
            mother=None,
        )

    def test_root_ascendant_get_returns_person(self):
        response = self.client.get("/root-ascendant/", {"identity_number": "ID0001"})
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertIn("data", data)
        self.assertEqual(data["data"]["identity_number"], "ID0001")
        self.assertEqual(data["data"]["name"], "Alice")

    def test_root_ascendant_get_400_when_person_not_found(self):
        response = self.client.get("/root-ascendant/", {"identity_number": "ID9999"})
        self.assertEqual(response.status_code, 400)


class PersonCreateAPITests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_create_person_returns_201_and_auto_identity_number(self):
        response = self.client.post(
            "/persons/",
            {"name": "Bob", "surname": "Jones"},
            format="json",
        )
        self.assertEqual(response.status_code, 201)
        data = response.json()
        self.assertIn("data", data)
        self.assertRegex(data["data"]["identity_number"], r"^ID\d{4}$")
        self.assertEqual(data["data"]["name"], "Bob")
        self.assertEqual(data["data"]["surname"], "Jones")
