import { OrderDetailView } from "@/components/account/AccountViews";
type Props = { params: Promise<{ id: string }> };
export default async function OrderDetailPage({ params }: Props) { const { id } = await params; return <OrderDetailView id={id} />; }
