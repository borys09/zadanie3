from django.urls import include, path
from rest_framework.routers import DefaultRouter

from api.views import CategoryViewSet, OrderViewSet, ProductViewSet, StoreViewSet, UserProfileViewSet

router = DefaultRouter()
router.register('categories', CategoryViewSet, basename='category')
router.register('products', ProductViewSet, basename='product')
router.register('stores', StoreViewSet, basename='store')
router.register('users', UserProfileViewSet, basename='user-profile')
router.register('orders', OrderViewSet, basename='order')

urlpatterns = [
    path('api/', include(router.urls)),
]
