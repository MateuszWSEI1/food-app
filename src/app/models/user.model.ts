export type UserRole = 'customer' | 'admin';

export interface Address {
  street: string;
  buildingNumber: string;
  apartmentNumber?: string;
  postalCode: string;
  city: string;
}

export interface UserAccountBase {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  phone?: string;
}

export interface CustomerAccount extends UserAccountBase {
  role: 'customer';
  deliveryAddress: Address;
}

export interface AdminAccount extends UserAccountBase {
  role: 'admin';
}

export type UserAccount = CustomerAccount | AdminAccount;

export type SafeUserAccount =
  | Omit<CustomerAccount, 'passwordHash'>
  | Omit<AdminAccount, 'passwordHash'>;