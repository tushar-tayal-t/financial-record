export interface Address {
  id_add?: string;
  userId?: string;
  street?: string;
  city?: string,
  state: string,
  zipCode: string,
  country: string
}

export interface User {
  id_user?: string;
  email: string;
  name: string;
  role: string;
  phoneNumber: string;
  password: string;
  address: Address
}