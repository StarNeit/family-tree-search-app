from rest_framework import serializers

from .models import Person
from .services import get_next_identity_number


class PersonSerializer(serializers.ModelSerializer):
    class Meta:
        model = Person
        fields = [
            "id",
            "identity_number",
            "name",
            "surname",
            "birth_date",
            "father_id",
            "mother_id",
        ]
        read_only_fields = fields


class PersonCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Person
        fields = [
            "name",
            "surname",
            "birth_date",
            "father",
            "mother",
        ]

    def create(self, validated_data):
        validated_data["identity_number"] = get_next_identity_number()
        return super().create(validated_data)


class IdentityNumberSearchSerializer(serializers.Serializer):
    identity_number = serializers.CharField(required=True, max_length=64)

    def validate_identity_number(self, value):
        value = (value or "").strip()
        if not value:
            raise serializers.ValidationError("Identity number is required.")
        if not Person.objects.filter(identity_number__iexact=value).exists():
            raise serializers.ValidationError(
                "No person found with this identity number."
            )
        return value


class FamilyTreeSearchSerializer(IdentityNumberSearchSerializer):
    depth = serializers.IntegerField(required=False, min_value=1, max_value=10000)


class RootAscendantSearchSerializer(IdentityNumberSearchSerializer):
    pass
