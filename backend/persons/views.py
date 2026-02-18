from django.db import transaction
from drf_yasg import openapi
from drf_yasg.utils import swagger_auto_schema
from rest_framework.permissions import AllowAny
from rest_framework.views import APIView

from utils.response import APIResponse

from .models import Person
from .serializers import (
    PersonCreateSerializer,
    PersonSerializer,
    FamilyTreeSearchSerializer,
    RootAscendantSearchSerializer,
)
from .services import get_descendants_tree, get_root_ascendant


class FamilyTreeViewerView(APIView):
    permission_classes = [AllowAny]

    @swagger_auto_schema(
        operation_summary="Family tree viewer",
        operation_description="GET: ?identity_number=... Returns full descendants tree (optional depth param).",
        manual_parameters=[
            openapi.Parameter("identity_number", openapi.IN_QUERY, type=openapi.TYPE_STRING, required=True),
            openapi.Parameter("depth", openapi.IN_QUERY, type=openapi.TYPE_INTEGER, required=False, description="Optional max depth; full tree when omitted"),
        ],
        tags=["Family tree"],
        responses={
            200: openapi.Response(description="Tree of descendants"),
            400: openapi.Response(description="Validation error (e.g. identity number not found)"),
            404: openapi.Response(description="Person not found"),
        },
    )
    def get(self, request):
        serializer = FamilyTreeSearchSerializer(data=request.query_params)
        if not serializer.is_valid():
            return APIResponse.validation_error_from_serializer(serializer)
        identity_number = serializer.validated_data["identity_number"]
        depth = serializer.validated_data.get("depth")
        person = Person.objects.filter(identity_number__iexact=identity_number).first()
        if person is None:
            return APIResponse.not_found("No person found with this identity number.")
        tree, has_more_descendants = get_descendants_tree(person, max_depth=depth)
        payload = {"tree": tree, "has_more_descendants": has_more_descendants}
        return APIResponse.success("Descendants tree retrieved successfully", payload)


class RootAscendantView(APIView):
    permission_classes = [AllowAny]

    @swagger_auto_schema(
        operation_summary="Root ascendant",
        operation_description="GET: ?identity_number=... Returns root ascendant.",
        manual_parameters=[
            openapi.Parameter("identity_number", openapi.IN_QUERY, type=openapi.TYPE_STRING, required=True),
        ],
        tags=["Family tree"],
        responses={
            200: PersonSerializer,
            400: openapi.Response(description="Validation error (e.g. identity number not found)"),
            404: openapi.Response(description="Person not found or root ascendant could not be determined"),
        },
    )
    def get(self, request):
        serializer = RootAscendantSearchSerializer(data=request.query_params)
        if not serializer.is_valid():
            return APIResponse.validation_error_from_serializer(serializer)
        identity_number = serializer.validated_data["identity_number"]
        person = Person.objects.filter(identity_number__iexact=identity_number).first()
        if person is None:
            return APIResponse.not_found("No person found with this identity number.")
        root = get_root_ascendant(person)
        if root is None:
            return APIResponse.not_found("Could not determine root ascendant.")
        return APIResponse.success("Root ascendant retrieved successfully", PersonSerializer(root).data)


class PersonCreateView(APIView):
    permission_classes = [AllowAny]

    @swagger_auto_schema(
        operation_summary="Create person",
        operation_description="POST: create a Person. Body: name, surname, birth_date (optional), father (id, optional), mother (id, optional). identity_number is auto-generated (ID0001, ID0002, ...).",
        request_body=PersonCreateSerializer,
        tags=["Family tree"],
        responses={201: PersonSerializer},
    )
    def post(self, request):
        serializer = PersonCreateSerializer(data=request.data)
        if not serializer.is_valid():
            return APIResponse.validation_error_from_serializer(serializer)
        with transaction.atomic():
            person = serializer.save()
        return APIResponse.created("Person created successfully", PersonSerializer(person).data)
