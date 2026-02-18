from django.db import DatabaseError, OperationalError, ProgrammingError
from django.http import JsonResponse
from rest_framework.exceptions import (
    AuthenticationFailed,
    NotAuthenticated,
    NotFound,
    PermissionDenied,
)
from rest_framework.views import exception_handler
from utils.response import APIResponse


def custom_exception_handler(exc, context):
    if isinstance(exc, NotFound):
        return APIResponse.not_found("Resource not found")

    if isinstance(exc, PermissionDenied):
        return APIResponse.forbidden("Permission denied")

    if isinstance(exc, (AuthenticationFailed, NotAuthenticated)):
        return APIResponse.unauthorized("Authentication credentials were not provided")

    if isinstance(exc, (DatabaseError, OperationalError, ProgrammingError)):
        return APIResponse.server_error(
            "Database error occurred. Please ensure migrations are run and "
            "database is properly configured."
        )

    response = exception_handler(exc, context)

    if response is not None:
        if hasattr(exc, "detail"):
            if isinstance(exc.detail, dict):
                return APIResponse.validation_error("Validation error", exc.detail)
            elif isinstance(exc.detail, list):
                return APIResponse.validation_error(
                    "Validation error", {"errors": exc.detail}
                )
            else:
                return APIResponse.error(
                    message=str(exc.detail), status_code=response.status_code
                )
        return APIResponse.error(
            message="An error occurred", status_code=response.status_code
        )

    return None


def custom_404_handler(request, exception):
    return JsonResponse(
        {"status": False, "message": "Endpoint not found", "data": None},
        status=404,
    )


def custom_500_handler(request):
    return JsonResponse(
        {"status": False, "message": "Internal server error", "data": None},
        status=500,
    )
