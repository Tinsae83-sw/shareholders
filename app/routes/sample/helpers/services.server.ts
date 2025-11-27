import { query } from "~/services/db.server";

export type Shareholder = {
  shareholder_id: string;
  name_english: string;
  name_amharic: string;
  gender: string;
  nationality: string;
  birth_date_english: string;
  birth_date_amharic: string;
  national_id_num: string;
  passport_num: string;
  tin_num: string;
  residency_status: string;
  phone_primary: string;
  phone_secondary: string;
  email: string;
  city: string;
  sub_city: string;
  wereda: string;
  house_num: string;
  subscribed_share: number;
  receipt_num: string;
  certificate_num: string;
  is_certificate_taken: boolean;
  dividend_bank_name: string;
  dividend_bank_account: string;
  medina_comment: string;
  general_comment: string;
  created_at?: string;
  updated_at?: string;
};

export async function getAll() {
  const result = await query<Shareholder>("SELECT * FROM shareholders ORDER BY created_at DESC");
  return result || [];
}

export async function deleteShareholder({ id }: { id: string }) {
  await query("DELETE FROM shareholders WHERE shareholder_id = ?", [id]);
  return { success: true };
}

export async function createOrUpdateShareholder(data: {
  shareholder_id?: string;
  name_english: string;
  name_amharic: string;
  gender: string;
  nationality: string;
  birth_date_english: string;
  birth_date_amharic: string;
  national_id_num: string;
  passport_num: string;
  tin_num: string;
  residency_status: string;
  phone_primary: string;
  phone_secondary: string;
  email: string;
  city: string;
  sub_city: string;
  wereda: string;
  house_num: string;
  subscribed_share: number;
  receipt_num: string;
  certificate_num: string;
  is_certificate_taken: boolean;
  dividend_bank_name: string;
  dividend_bank_account: string;
  medina_comment: string;
  general_comment: string;
}) {
  const { shareholder_id, ...shareholderData } = data;
  
  const updateFields = [
    'name_english', 'name_amharic', 'gender', 'nationality',
    'birth_date_english', 'birth_date_amharic', 'national_id_num',
    'passport_num', 'tin_num', 'residency_status', 'phone_primary',
    'phone_secondary', 'email', 'city', 'sub_city', 'wereda', 'house_num',
    'subscribed_share', 'receipt_num', 'certificate_num',
    'is_certificate_taken', 'dividend_bank_name', 'dividend_bank_account',
    'medina_comment', 'general_comment', 'updated_at'
  ];

  const updateValues = [
    shareholderData.name_english,
    shareholderData.name_amharic,
    shareholderData.gender || null,
    shareholderData.nationality || null,
    shareholderData.birth_date_english || null,
    shareholderData.birth_date_amharic || null,
    shareholderData.national_id_num || null,
    shareholderData.passport_num || null,
    shareholderData.tin_num || null,
    shareholderData.residency_status || null,
    shareholderData.phone_primary,
    shareholderData.phone_secondary || null,
    shareholderData.email || null,
    shareholderData.city || null,
    shareholderData.sub_city || null,
    shareholderData.wereda || null,
    shareholderData.house_num || null,
    shareholderData.subscribed_share || 0,
    shareholderData.receipt_num || null,
    shareholderData.certificate_num || null,
    shareholderData.is_certificate_taken || false,
    shareholderData.dividend_bank_name || null,
    shareholderData.dividend_bank_account || null,
    shareholderData.medina_comment || null,
    shareholderData.general_comment || null,
    new Date().toISOString().slice(0, 19).replace('T', ' ')
  ];
  
  if (shareholder_id) {
    // Update existing shareholder
    await query(
      `UPDATE shareholders SET 
        ${updateFields.map(field => `${field} = ?`).join(', ')}
       WHERE shareholder_id = ?`,
      [...updateValues, shareholder_id]
    );
    return { success: true };
  } else {
    // Create new shareholder
    const newShareholderId = `SH${Date.now().toString().slice(-8)}`;
    await query(
      `INSERT INTO shareholders 
       (shareholder_id, ${updateFields.join(', ')})
       VALUES (?, ${updateFields.map(() => '?').join(', ')})`,
      [newShareholderId, ...updateValues]
    );
    return { success: true };
  }
}
