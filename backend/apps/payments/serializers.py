from rest_framework import serializers

from .models import Payment


class PaymentStartSerializer(serializers.Serializer):
    order_number = serializers.CharField(max_length=20)


class PaymentStartResponseSerializer(serializers.Serializer):
    payment_id = serializers.IntegerField()
    order_number = serializers.CharField()
    amount = serializers.IntegerField(help_text="Amount in toman")
    authority = serializers.CharField()
    payment_url = serializers.CharField(help_text="Redirect the buyer to this URL")


class PaymentSerializer(serializers.ModelSerializer):
    order_number = serializers.CharField(source="order.number", read_only=True)

    class Meta:
        model = Payment
        fields = ["id", "order_number", "amount", "status", "ref_id", "created_at"]