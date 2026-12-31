from rest_framework.pagination import PageNumberPagination


class BlogPagination(PageNumberPagination):
    """Same response envelope as the rest of the API, with a bounded `page_size`."""

    page_size = 12
    page_size_query_param = "page_size"
    max_page_size = 50