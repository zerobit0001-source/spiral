export interface AccountUser { id: number; phone_number: string; first_name: string; last_name: string; email: string; has_password: boolean }
export type UpdateAccountPayload = Partial<Pick<AccountUser, 'first_name' | 'last_name' | 'email'>>;
export interface ChangePasswordPayload { current_password?: string; new_password: string }
export interface DetailResponse { detail: string }
export interface Address {
  id: number; title: string; recipient_name: string; recipient_phone: string; province: string; city: string;
  address_line: string; postal_code: string; is_default: boolean; created_at: string; updated_at: string;
}
export type AddressPayload = Omit<Address, 'id' | 'created_at' | 'updated_at'>;
export type CreateAddressPayload = Omit<AddressPayload, 'is_default'> & { is_default?: boolean };
export type UpdateAddressPayload = Partial<CreateAddressPayload>;
