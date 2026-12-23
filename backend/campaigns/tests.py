from decimal import Decimal

from django.test import TestCase
from rest_framework.test import APIClient

from accounts.models import User
from campaigns.models import Campaign, Pledge, ProofSubmission
from orders.models import Order, OrderStatus, OrderStatusHistory


class CampaignLifecycleTests(TestCase):
    def setUp(self):
        self.artisan = User.objects.create_user(
            username="test_artisan", password="safe-test-password", role="artisan"
        )
        self.backer = User.objects.create_user(
            username="test_backer", password="safe-test-password", role="buyer"
        )
        self.campaign = Campaign.objects.create(
            title="Test Loom Restoration",
            artisan=self.artisan,
            description="Restore a heritage loom.",
            funding_goal=Decimal("1000.00"),
        )

    def test_funded_settlement_captures_pledges_and_creates_reward_order(self):
        pledge = Pledge.objects.create(
            user=self.backer,
            campaign=self.campaign,
            amount=Decimal("1000.00"),
            backer_name="Test Backer",
        )

        self.campaign.settle_pledges("funded")

        pledge.refresh_from_db()
        self.campaign.refresh_from_db()
        reward_order = Order.objects.get(originating_pledge=pledge)

        self.assertEqual(self.campaign.status, "funded")
        self.assertEqual(pledge.status, "captured")
        self.assertTrue(reward_order.is_backer_reward)
        self.assertEqual(reward_order.status, OrderStatus.CONFIRMED)
        self.assertEqual(reward_order.items.count(), 1)

    def test_failed_settlement_releases_pledges_and_removes_rewards(self):
        pledge = Pledge.objects.create(
            user=self.backer,
            campaign=self.campaign,
            amount=Decimal("250.00"),
            backer_name="Test Backer",
        )
        Order.objects.create(
            user=self.backer,
            originating_campaign=self.campaign,
            originating_pledge=pledge,
            is_backer_reward=True,
        )

        self.campaign.settle_pledges("failed")

        pledge.refresh_from_db()
        self.campaign.refresh_from_db()
        self.assertEqual(self.campaign.status, "failed")
        self.assertEqual(pledge.status, "released")
        self.assertFalse(Order.objects.filter(originating_campaign=self.campaign).exists())

    def test_proof_requires_gps_metadata(self):
        proof = ProofSubmission.objects.create(
            campaign=self.campaign,
            phase_title="Loom setup",
            description="Initial setup proof",
        )

        verified, _ = proof.verify_exif()

        proof.refresh_from_db()
        self.assertFalse(verified)
        self.assertEqual(proof.status, "rejected")

    def test_delivery_marks_payout_available_and_records_history(self):
        order = Order.objects.create(user=self.backer, total_amount=Decimal("1250.00"))

        order.mark_delivered()

        order.refresh_from_db()
        self.assertEqual(order.status, OrderStatus.DELIVERED)
        self.assertTrue(order.payout_available)
        self.assertTrue(
            OrderStatusHistory.objects.filter(order=order, status=OrderStatus.DELIVERED).exists()
        )

    def test_admin_campaign_queue_requires_an_admin_account(self):
        client = APIClient()
        self.assertEqual(client.get("/api/admin/campaigns/pending/").status_code, 401)

        admin = User.objects.create_user(
            username="test_admin", password="safe-test-password", role="admin"
        )
        client.force_authenticate(user=admin)
        self.assertEqual(client.get("/api/admin/campaigns/pending/").status_code, 200)
