export interface Branch {
  id: number | string;
  name: string;
  address: string;
  phone: string;
  email: string;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface CreateBranchRequest {
  name: string;
  address: string;
  phone: string;
  email: string;
  is_active?: boolean;
}

export interface UpdateBranchRequest {
  id: number | string;
  data: Partial<CreateBranchRequest>;
}
