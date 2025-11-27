import { z } from "zod";

export const ShareholderSchema = z.object({
  shareholder_id: z.string().min(1, "Shareholder ID is required"),
  name_amharic: z.string().min(1, "Amharic name is required"),
  name_english: z.string().min(1, "English name is required"),
  gender: z.enum(['Male', 'Female', 'Other']).optional(),
  nationality: z.string().default('ኢትዮጵያዊ'),
  birth_date_amharic: z.string().optional(),
  birth_date_english: z.string().or(z.date()).optional(),
  national_id_num: z.string().optional(),
  passport_num: z.string().optional(),
  tin_num: z.string().optional(),
  residency_status: z.enum(['Resident', 'Non-Resident']).optional(),
  city: z.string().optional(),
  sub_city: z.string().optional(),
  wereda: z.string().optional(),
  house_num: z.string().optional(),
  phone_primary: z.string().min(1, "Primary phone is required"),
  phone_secondary: z.string().optional(),
  email: z.string().email("Invalid email").optional().or(z.literal('')),
  dividend_bank_name: z.string().optional(),
  dividend_bank_account: z.string().optional(),
  subscribed_share: z.number().min(0, "Share amount cannot be negative").default(0),
  receipt_num: z.string().optional(),
  certificate_num: z.string().optional(),
  is_certificate_taken: z.boolean().default(false),
  medina_comment: z.string().optional(),
  general_comment: z.string().optional(),
  created_by: z.string().optional(),
  updated_by: z.string().optional(),
});

export function validateShareholderField<T extends keyof typeof ShareholderSchema.shape>(
  fieldName: T,
  value: unknown
) {
  return ShareholderSchema.shape[fieldName].safeParse(value);
}

export type Shareholder = z.infer<typeof ShareholderSchema> & {
  created_at: string;
  updated_at: string;
};

export type ShareholderCreate = Omit<Shareholder, 'created_at' | 'updated_at'>;
export type ShareholderUpdate = Partial<ShareholderCreate>;
