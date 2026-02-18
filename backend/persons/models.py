from django.db import models


class Person(models.Model):
    id = models.AutoField(primary_key=True, db_column="Id")
    father = models.ForeignKey(
        "self",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="children_as_father",
        db_column="FatherId",
    )
    mother = models.ForeignKey(
        "self",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="children_as_mother",
        db_column="MotherId",
    )
    name = models.CharField(max_length=255, db_column="Name")
    surname = models.CharField(max_length=255, db_column="Surname")
    birth_date = models.DateField(null=True, blank=True, db_column="BirthDate")
    identity_number = models.CharField(
        max_length=64, unique=True, db_column="IdentityNumber", db_index=True
    )

    class Meta:
        db_table = "site_person"
        verbose_name = "Person"
        verbose_name_plural = "Persons"
        ordering = ["surname", "name"]

    def __str__(self):
        return f"{self.name} {self.surname} ({self.identity_number})"
