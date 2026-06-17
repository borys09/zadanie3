from rest_framework import status, viewsets
from rest_framework.response import Response

from .data import CATEGORIES, ORDERS, PRODUCTS, STORES, USERS
from .serializers import (
    CategorySerializer,
    OrderSerializer,
    ProductSerializer,
    StoreSerializer,
    UserProfileSerializer,
)


class InMemoryViewSet(viewsets.ViewSet):
    dataset = []
    serializer_class = None

    def list(self, request):
        serializer = self.serializer_class(self.dataset, many=True)
        return Response(serializer.data)

    def retrieve(self, request, pk=None):
        item = self.find_item(pk)
        if item is None:
            return Response({'detail': 'Nie znaleziono zasobu.'}, status=status.HTTP_404_NOT_FOUND)
        serializer = self.serializer_class(item)
        return Response(serializer.data)

    def create(self, request):
        serializer = self.serializer_class(data=request.data)
        serializer.is_valid(raise_exception=True)
        new_item = {'id': self.next_id(), **serializer.validated_data}
        self.dataset.append(new_item)
        return Response(self.serializer_class(new_item).data, status=status.HTTP_201_CREATED)

    def update(self, request, pk=None):
        item = self.find_item(pk)
        if item is None:
            return Response({'detail': 'Nie znaleziono zasobu.'}, status=status.HTTP_404_NOT_FOUND)
        serializer = self.serializer_class(data=request.data)
        serializer.is_valid(raise_exception=True)
        item.update(serializer.validated_data)
        return Response(self.serializer_class(item).data)

    def partial_update(self, request, pk=None):
        item = self.find_item(pk)
        if item is None:
            return Response({'detail': 'Nie znaleziono zasobu.'}, status=status.HTTP_404_NOT_FOUND)
        serializer = self.serializer_class(item, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        item.update(serializer.validated_data)
        return Response(self.serializer_class(item).data)

    def destroy(self, request, pk=None):
        item = self.find_item(pk)
        if item is None:
            return Response({'detail': 'Nie znaleziono zasobu.'}, status=status.HTTP_404_NOT_FOUND)
        self.dataset.remove(item)
        return Response(status=status.HTTP_204_NO_CONTENT)

    def find_item(self, pk):
        return next((item for item in self.dataset if str(item['id']) == str(pk)), None)

    def next_id(self):
        return max((item['id'] for item in self.dataset), default=0) + 1


class CategoryViewSet(InMemoryViewSet):
    dataset = CATEGORIES
    serializer_class = CategorySerializer


class ProductViewSet(InMemoryViewSet):
    dataset = PRODUCTS
    serializer_class = ProductSerializer


class StoreViewSet(InMemoryViewSet):
    dataset = STORES
    serializer_class = StoreSerializer


class UserProfileViewSet(InMemoryViewSet):
    dataset = USERS
    serializer_class = UserProfileSerializer


class OrderViewSet(InMemoryViewSet):
    dataset = ORDERS
    serializer_class = OrderSerializer
