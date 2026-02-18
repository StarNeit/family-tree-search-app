from rest_framework import status
from rest_framework.response import Response


class APIResponse:
    @staticmethod
    def success(message="Success", data=None, status_code=status.HTTP_200_OK):
        return Response(
            {"status": True, "message": message, "data": data}, status=status_code
        )

    @staticmethod
    def error(message="Error", data=None, status_code=status.HTTP_400_BAD_REQUEST):
        return Response(
            {"status": False, "message": message, "data": data}, status=status_code
        )

    @staticmethod
    def not_found(message="Resource not found", data=None):
        return APIResponse.error(
            message=message, data=data, status_code=status.HTTP_404_NOT_FOUND
        )

    @staticmethod
    def forbidden(message="Forbidden", data=None):
        return APIResponse.error(
            message=message, data=data, status_code=status.HTTP_403_FORBIDDEN
        )

    @staticmethod
    def unauthorized(message="Unauthorized", data=None):
        return APIResponse.error(
            message=message, data=data, status_code=status.HTTP_401_UNAUTHORIZED
        )

    @staticmethod
    def server_error(message="Internal server error", data=None):
        return APIResponse.error(
            message=message,
            data=data,
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        )

    @staticmethod
    def validation_error(message="Validation error", errors=None):
        return APIResponse.error(
            message=message, data={"errors": errors} if errors else None
        )

    @staticmethod
    def validation_error_from_serializer(
        serializer, default_message="Validation failed"
    ):
        errors = serializer.errors
        first_val = list(errors.values())[0] if errors else None
        if isinstance(first_val, list) and first_val:
            message = first_val[0]
        elif isinstance(first_val, str):
            message = first_val
        else:
            message = default_message
        return APIResponse.validation_error(message, errors)

    @staticmethod
    def created(message="Resource created successfully", data=None):
        return APIResponse.success(
            message=message, data=data, status_code=status.HTTP_201_CREATED
        )
