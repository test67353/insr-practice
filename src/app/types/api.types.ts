export interface Contract {
  id: string;
  customer: string;
  policyNumber: string;
  insuranceStartOn: Date | string;
  status: 'Active' | 'Inactive';
}

export interface Address {
  city: string;
  street: string;
  state: string;
  zip: string;
}

export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: Address;
}

export interface ContractListRow {
  policyNumber: string;
  status: 'Active' | 'Inactive';
  insuranceStartOn: Date | string;
  customer: string;
  phone: string;
  email: string;
}
