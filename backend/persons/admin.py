from django.contrib import admin
from .models import Person


@admin.register(Person)
class PersonAdmin(admin.ModelAdmin):
    list_display = ("identity_number", "name", "surname", "birth_date", "father", "mother")
    list_filter = ("surname",)
    search_fields = ("identity_number", "name", "surname")
    raw_id_fields = ("father", "mother")
