from django.urls import path
from .views import FamilyTreeViewerView, RootAscendantView, PersonCreateView

urlpatterns = [
    path("family-tree/", FamilyTreeViewerView.as_view(), name="family-tree-viewer"),
    path("root-ascendant/", RootAscendantView.as_view(), name="root-ascendant"),
    path("persons/", PersonCreateView.as_view(), name="person-create"),
]
