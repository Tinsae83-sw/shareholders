import { useState, useRef, useEffect } from "react";
import { Link, useLoaderData, useFetcher } from "react-router";
import { Button } from "~/components/ui/button";
import { Plus, Home, Users, FileText, ChevronRight } from "lucide-react";
import { query } from "~/services/db.server";
import { DataTable } from "~/components/ui/data-table";
import { columns as baseColumns } from "~/components/shareholders/columns";
import { DisplayForm } from "./helpers/display-form";
import type { Shareholder } from "./helpers/services.server";

// Loader – fetches all shareholders
export async function loader() {
  const shareholders = await query("SELECT * FROM shareholders");
  return { shareholders };
}

// Action – handles create, update, and delete
export async function action({ request }: { request: Request }) {
  const formData = await request.formData();
  const action = formData.get("_action") as string;
  const id = formData.get("shareholder_id") as string;

  if (action === "delete") {
    await query("DELETE FROM shareholders WHERE shareholder_id = ?", [id]);
    return { success: true };
  }

  // Get all form data
  const shareholderData = {
    name_english: formData.get("name_english") as string,
    name_amharic: formData.get("name_amharic") as string,
    gender: formData.get("gender") as string,
    nationality: formData.get("nationality") as string,
    birth_date_english: formData.get("birth_date_english") as string,
    birth_date_amharic: formData.get("birth_date_amharic") as string,
    national_id_num: formData.get("national_id_num") as string,
    passport_num: formData.get("passport_num") as string || null,
    tin_num: formData.get("tin_num") as string || null,
    residency_status: formData.get("residency_status") as string,
    phone_primary: formData.get("phone_primary") as string,
    phone_secondary: formData.get("phone_secondary") as string || null,
    email: formData.get("email") as string || null,
    city: formData.get("city") as string || null,
    sub_city: formData.get("sub_city") as string || null,
    wereda: formData.get("wereda") as string || null,
    house_num: formData.get("house_num") as string || null,
    subscribed_share: formData.get("subscribed_share") ? Number(formData.get("subscribed_share")) : 0,
    receipt_num: formData.get("receipt_num") as string || null,
    certificate_num: formData.get("certificate_num") as string || null,
    is_certificate_taken: formData.get("is_certificate_taken") === 'true',
    dividend_bank_name: formData.get("dividend_bank_name") as string || null,
    dividend_bank_account: formData.get("dividend_bank_account") as string || null,
    medina_comment: formData.get("medina_comment") as string || null,
    general_comment: formData.get("general_comment") as string || null,
  };

  if (action === "update" && id) {
    // Helper function to handle date formatting
    const formatDate = (dateStr: string | null): string | null => {
      if (!dateStr) return null;
      try {
        const date = new Date(dateStr);
        return isNaN(date.getTime()) ? null : date.toISOString().split('T')[0];
      } catch {
        return null;
      }
    };

    // Update existing shareholder with all fields
    await query(
      `UPDATE shareholders SET 
        name_english = ?, 
        name_amharic = ?,
        gender = ?,
        nationality = ?,
        birth_date_english = ?,
        birth_date_amharic = ?,
        national_id_num = ?,
        passport_num = ?,
        tin_num = ?,
        residency_status = ?,
        phone_primary = ?,
        phone_secondary = ?,
        email = ?,
        city = ?,
        sub_city = ?,
        wereda = ?,
        house_num = ?,
        subscribed_share = ?,
        receipt_num = ?,
        certificate_num = ?,
        is_certificate_taken = ?,
        dividend_bank_name = ?,
        dividend_bank_account = ?,
        medina_comment = ?,
        general_comment = ?,
        updated_at = CURRENT_TIMESTAMP 
       WHERE shareholder_id = ?`,
      [
        shareholderData.name_english || null,
        shareholderData.name_amharic || null,
        shareholderData.gender || null,
        shareholderData.nationality || null,
        formatDate(shareholderData.birth_date_english),
        shareholderData.birth_date_amharic || null,
        shareholderData.national_id_num || null,
        shareholderData.passport_num || null,
        shareholderData.tin_num || null,
        shareholderData.residency_status || null,
        shareholderData.phone_primary || null,
        shareholderData.phone_secondary || null,
        shareholderData.email || null,
        shareholderData.city || null,
        shareholderData.sub_city || null,
        shareholderData.wereda || null,
        shareholderData.house_num || null,
        shareholderData.subscribed_share || 0,
        shareholderData.receipt_num || null,
        shareholderData.certificate_num || null,
        shareholderData.is_certificate_taken ? 1 : 0,
        shareholderData.dividend_bank_name || null,
        shareholderData.dividend_bank_account || null,
        shareholderData.medina_comment || null,
        shareholderData.general_comment || null,
        id
      ]
    );
    // signal success for the update path
    return { success: true };
  } else {
    // Create new shareholder with all fields
    const newShareholderId = `SH${Date.now().toString().slice(-8)}`;
    // In a production app, you'd get this from the authenticated user's session
    // For now, we'll use NULL since we've made the columns nullable
    
   // First, modify the table to make created_by and updated_by nullable if they aren't already
   await query(`
     ALTER TABLE shareholders 
     MODIFY COLUMN created_by VARCHAR(255) NULL,
     MODIFY COLUMN updated_by VARCHAR(255) NULL
   `).catch(() => {
     // Ignore error if columns are already nullable
     console.log('Columns already nullable or error making them nullable');
   });

   // Get current timestamp in MySQL format
   const currentTimestamp = new Date().toISOString().slice(0, 19).replace('T', ' ');
   
   // Define the columns we want to insert explicitly
   const insertColumns = [
     'shareholder_id', 'name_amharic', 'name_english', 'gender', 'nationality',
     'birth_date_amharic', 'birth_date_english', 'national_id_num', 'passport_num',
     'tin_num', 'residency_status', 'city', 'sub_city', 'wereda', 'house_num',
     'phone_primary', 'phone_secondary', 'email', 'dividend_bank_name',
     'dividend_bank_account', 'subscribed_share', 'receipt_num', 'certificate_num',
     'is_certificate_taken', 'medina_comment', 'general_comment',
     'created_at', 'updated_at', 'created_by', 'updated_by'
   ];
   
   // Create placeholders for the query
   const placeholders = insertColumns.map(() => '?').join(', ');
   
   // Prepare values in the correct order
   const values = [
     newShareholderId,
     shareholderData.name_amharic,
     shareholderData.name_english,
     shareholderData.gender,
     shareholderData.nationality,
     shareholderData.birth_date_amharic,
     shareholderData.birth_date_english,
     shareholderData.national_id_num,
     shareholderData.passport_num,
     shareholderData.tin_num,
     shareholderData.residency_status,
     shareholderData.city,
     shareholderData.sub_city,
     shareholderData.wereda,
     shareholderData.house_num,
     shareholderData.phone_primary,
     shareholderData.phone_secondary,
     shareholderData.email,
     shareholderData.dividend_bank_name,
     shareholderData.dividend_bank_account,
     shareholderData.subscribed_share,
     shareholderData.receipt_num,
     shareholderData.certificate_num,
     shareholderData.is_certificate_taken ? 1 : 0,
     shareholderData.medina_comment || null,
     shareholderData.general_comment || null,
     currentTimestamp, // created_at
     currentTimestamp, // updated_at
     null, // created_by
     null  // updated_by
   ];
   
   // Build and execute the query
   const queryStr = `
     INSERT INTO shareholders (${insertColumns.join(', ')})
     VALUES (${placeholders})
   `;
   
   await query(queryStr, values);

  return { success: true };
}

}

export default function SamplePage() {
  const { shareholders } = useLoaderData<{ shareholders: any[] }>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentShareholder, setCurrentShareholder] = useState<any | null>(null);
  const fetcher = useFetcher();
  const formRef = useRef<HTMLFormElement>(null);

  const handleInsert = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentShareholder(null);
    setIsModalOpen(true);
  };

  const handleEdit = (shareholder: any) => {
    setCurrentShareholder(shareholder);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (!confirm("Are you sure you want to delete this shareholder?")) return;
    // submit delete via fetcher, reload will happen on success
    fetcher.submit({ _action: "delete", shareholder_id: id }, { method: "post" });
  };

  useEffect(() => {
    if ((fetcher.data as any)?.success) {
      window.location.reload();
    }
  }, [fetcher.data]);

  // Calculate total subscribed shares
  const totalSubscribedShares = shareholders?.reduce((total, shareholder) => {
    return total + (Number(shareholder.subscribed_share) || 0);
  }, 0) || 0;

  // Count shareholders with certificates
  const shareholdersWithCertificates = shareholders?.filter(s => s.is_certificate_taken)?.length || 0;

  return (
    <div className="container mx-auto p-6">
      {/* Enhanced Header Section */}
      <div className="mb-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-4">
          <Link 
            to="/" 
            className="flex items-center hover:text-foreground transition-colors duration-200"
          >
            <Home className="h-4 w-4 mr-1" />
            Home
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-foreground font-medium">Shareholders</span>
        </nav>

        {/* Main Header */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-primary/10 rounded-lg shadow-sm">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  Shareholders Management
                </h1>
                <div className="w-12 h-1 bg-gradient-to-r from-primary to-primary/60 rounded-full mt-2"></div>
              </div>
            </div>
            
            <p className="text-muted-foreground max-w-2xl leading-relaxed text-base">
              Manage your company's shareholders with ease. Add new shareholders, update existing records, 
              and maintain comprehensive profiles including contact information, share ownership, 
              and certificate details in one centralized system.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 min-w-[300px]">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Users className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-800">Total</span>
              </div>
              <p className="text-2xl font-bold text-blue-900">
                {shareholders?.length || 0}
              </p>
              <p className="text-xs text-blue-600 mt-1">Shareholders</p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-lg p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium text-green-800">Active</span>
              </div>
              <p className="text-2xl font-bold text-green-900">
                {shareholdersWithCertificates}
              </p>
              <p className="text-xs text-green-600 mt-1">Certificates Issued</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-lg p-4 shadow-sm col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="h-4 w-4 text-purple-600" />
                <span className="text-sm font-medium text-purple-800">Shares</span>
              </div>
              <p className="text-2xl font-bold text-purple-900">
                {totalSubscribedShares.toLocaleString()}
              </p>
              <p className="text-xs text-purple-600 mt-1">Total Subscribed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Data Table Section */}
      <div className="bg-white shadow-lg rounded-xl border border-gray-100 overflow-hidden">
        <DataTable
          toolbarProps={{ 
            showAlphabetFilter: true, 
            showGenderFilter: true, 
            actions: (
              <div className="flex items-center space-x-2">
                <Button 
                  size="sm" 
                  onClick={handleInsert} 
                  className="whitespace-nowrap bg-primary hover:bg-primary/90 shadow-sm transition-all duration-200"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Shareholder
                </Button>
              </div>
            ) 
          }}
          columns={[...baseColumns, {
            id: 'actions',
            header: 'Actions',
            cell: ({ row }: { row: any }) => {
              const shareholder = row.original as any;
              return (
                <div className="flex gap-2 justify-end">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleEdit(shareholder)} 
                    className="border-blue-200 text-blue-700 hover:bg-blue-50 hover:text-blue-800 transition-colors duration-200"
                  >
                    Edit
                  </Button>
                  <Button 
                    variant="destructive" 
                    size="sm" 
                    onClick={() => handleDelete(shareholder.shareholder_id)}
                    className="transition-colors duration-200"
                  >
                    Delete
                  </Button>
                </div>
              );
            }
          } as any]}
          data={shareholders || []}
          searchKey="name_english"
          pageSize={10}
          showPagination
          showToolbar
        />
      </div>

      {/* Modal Form */}
      <DisplayForm
        editShareholder={currentShareholder}
        isModalOpen={isModalOpen}
        setEditShareholder={setCurrentShareholder}
        setIsModalOpen={setIsModalOpen}
      />
    </div>
  );
}