import type { Address } from "@/types";
export type MockOrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";
export interface MockOrderItem { id: number; name: string; weight: string; quantity: number; price: number; image: string | null }
export interface MockOrder { id: string; date: string; status: MockOrderStatus; total: number; items: MockOrderItem[]; recipient: string; phone: string; address: string; payment: string; subtotal: number; shipping: number }
export const mockAccountProfile = { first_name: "امیررضا", last_name: "عبدالهی", phone_number: "۰۹۱۲۱۲۳۴۵۶۷", email: "amirreza@example.com" };
export const mockAccountAddresses: Address[] = [
 { id: 1, title: "خانه", recipient_name: "امیررضا عبدالهی", recipient_phone: "۰۹۱۲۱۲۳۴۵۶۷", province: "تهران", city: "تهران", address_line: "سعادت‌آباد، خیابان سرو غربی، پلاک ۱۲، واحد ۴", postal_code: "۱۹۹۸۷۶۵۴۳۲", is_default: true, created_at: "2026-12-01", updated_at: "2026-12-01" },
 { id: 2, title: "محل کار", recipient_name: "امیررضا عبدالهی", recipient_phone: "۰۹۱۲۱۲۳۴۵۶۷", province: "تهران", city: "تهران", address_line: "خیابان ولیعصر، بالاتر از پارک ساعی، پلاک ۸۰", postal_code: "۱۴۳۵۶۷۸۹۰۱", is_default: false, created_at: "2026-12-02", updated_at: "2026-12-02" },
];
const items = [{ id: 1, name: "اتیوپی یرگاچف", weight: "۲۵۰ گرم · دانه کامل", quantity: 1, price: 525000, image: "/images/landing/coffee pack cut.jpeg" }, { id: 2, name: "کلمبیا سوپریمو", weight: "۲۵۰ گرم · اسپرسو", quantity: 2, price: 480000, image: "/images/landing/coffee pack 2.jpeg" }];
export const mockAccountOrders: MockOrder[] = [
 { id: "SP-260318", date: "۱۴۰۵/۰۹/۲۸", status: "processing", total: 1005000, items: [items[0]], recipient: "امیررضا عبدالهی", phone: "۰۹۱۲۱۲۳۴۵۶۷", address: "تهران، سعادت‌آباد، خیابان سرو غربی، پلاک ۱۲، واحد ۴", payment: "پرداخت آنلاین", subtotal: 525000, shipping: 0 },
 { id: "SP-260271", date: "۱۴۰۵/۰۹/۲۰", status: "delivered", total: 960000, items: [items[1]], recipient: "امیررضا عبدالهی", phone: "۰۹۱۲۱۲۳۴۵۶۷", address: "تهران، سعادت‌آباد، خیابان سرو غربی، پلاک ۱۲، واحد ۴", payment: "پرداخت آنلاین", subtotal: 960000, shipping: 0 },
 { id: "SP-260194", date: "۱۴۰۵/۰۹/۱۲", status: "shipped", total: 525000, items: [items[0]], recipient: "امیررضا عبدالهی", phone: "۰۹۱۲۱۲۳۴۵۶۷", address: "تهران، سعادت‌آباد، خیابان سرو غربی، پلاک ۱۲، واحد ۴", payment: "پرداخت آنلاین", subtotal: 525000, shipping: 0 },
];
