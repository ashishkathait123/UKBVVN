"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, Database, FileSpreadsheet, Play, Upload, XCircle } from "lucide-react";
import { toast } from "sonner";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Button, Card, KpiCard, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { formatCurrencyINR, formatNumber } from "@/lib/utils";
import { DEPARTMENT_CAPACITY_BASELINE } from "@/data/mock/capacity";

interface ParsedRow {
  rowNum: number;
  legacyId: string;
  year: string;
  applicantName: string;
  districtCode: string;
  schemeCode: string;
  category: string;
  projectCost: string;
  status: string;
  validationState: "valid" | "invalid" | "duplicate";
  issues: string[];
}

interface MigrationBatchHistory {
  id: string;
  fileName: string;
  runAt: string;
  totalRows: number;
  validRows: number;
  duplicateRows: number;
  invalidRows: number;
  mode: "dry_run_demo";
}

const VALID_DISTRICTS = new Set(["DDN", "HDR", "NTL", "USN", "ALM", "PRG", "THG", "PTG", "CML", "RDR", "UTK", "BGS", "CMP"]);

const SAMPLE_LEGACY_CSV = `legacy_id,year,applicant_name,district_code,scheme_code,category,project_cost,status
LEG-2004-001,2004,Harish Chandra (Sample),DDN,PM_AJAY_IND,SC,75000,closed
LEG-2008-014,2008,Kamleshwari Devi (Sample),ALM,SHILPI_GRAM,SC,50000,closed
LEG-2012-089,2012,Mohan Singh (Sample),HDR,SCST_SES,ST,120000,active
LEG-2012-089,2012,Mohan Singh (Sample),HDR,SCST_SES,ST,120000,active
LEG-2016-203,2016,,NTL,JEEVIKA_AVSAR,SC,100000,closed
LEG-2019-412,2019,Geeta Rawat (Sample),XYZ,PM_AJAY_IND,SC,150000,closed
LEG-2023-801,2023,Rakesh Kumar (Sample),USN,NAT_CORP,OBC,-25000,overdue
LEG-2025-915,2025,Sunil Arya (Sample),PRG,URBAN_SHOP,SC,85000,disbursed`;

const COLUMN_MAPPINGS = [
  { source: "legacy_id", target: "LegacyRecord.sourceRecordId", required: true },
  { source: "year", target: "Application.financialYear (2001–2026)", required: true },
  { source: "applicant_name", target: "Applicant.fullName", required: true },
  { source: "district_code", target: "District.code (13 UK Districts)", required: true },
  { source: "scheme_code", target: "Scheme.code", required: true },
  { source: "category", target: "Applicant.socialCategory", required: false },
  { source: "project_cost", target: "Project.requestedCost (NUMERIC)", required: true },
  { source: "status", target: "Application.legacyStatus", required: false },
];

function validateCsvText(csvText: string): ParsedRow[] {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) return [];

  const seenIds = new Set<string>();
  const rows: ParsedRow[] = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(",").map((c) => c.trim());
    const [legacyId = "", year = "", applicantName = "", districtCode = "", schemeCode = "", category = "", projectCost = "", status = ""] = cols;
    const issues: string[] = [];
    let isDuplicate = false;

    if (!legacyId) issues.push("Missing legacy_id");
    else if (seenIds.has(legacyId)) {
      isDuplicate = true;
      issues.push("Duplicate legacy_id in batch");
    } else {
      seenIds.add(legacyId);
    }

    const yrNum = Number(year);
    if (!year || Number.isNaN(yrNum) || yrNum < 2001 || yrNum > 2026) {
      issues.push("Year outside 2001–2026");
    }
    if (!applicantName) issues.push("Missing applicant_name");
    if (!districtCode || !VALID_DISTRICTS.has(districtCode.toUpperCase())) {
      issues.push("Invalid UK district code");
    }
    if (!schemeCode) issues.push("Missing scheme_code");
    const costNum = Number(projectCost);
    if (projectCost === "" || Number.isNaN(costNum) || costNum <= 0) {
      issues.push("Invalid project_cost (must be > 0)");
    }

    const validationState: ParsedRow["validationState"] = isDuplicate
      ? "duplicate"
      : issues.length > 0
        ? "invalid"
        : "valid";

    rows.push({
      rowNum: i,
      legacyId,
      year,
      applicantName,
      districtCode,
      schemeCode,
      category,
      projectCost,
      status,
      validationState,
      issues,
    });
  }
  return rows;
}

export default function DataMigrationDemoPage() {
  const locale = usePortalStore((s) => s.locale);
  const [fileName, setFileName] = useState<string>("sample_legacy_2001_2026.csv");
  const [rows, setRows] = useState<ParsedRow[]>(() => validateCsvText(SAMPLE_LEGACY_CSV));
  const [history, setHistory] = useState<MigrationBatchHistory[]>([
    {
      id: "BATCH-DEMO-001",
      fileName: "ukbvvn_rehearsal_2001_2010_demo.csv",
      runAt: "2026-12-18 14:20 IST",
      totalRows: 8,
      validRows: 4,
      duplicateRows: 1,
      invalidRows: 3,
      mode: "dry_run_demo",
    },
  ]);

  const validCount = rows.filter((r) => r.validationState === "valid").length;
  const dupCount = rows.filter((r) => r.validationState === "duplicate").length;
  const invalidCount = rows.filter((r) => r.validationState === "invalid").length;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);

    if (file.name.toLowerCase().endsWith(".xlsx") || file.name.toLowerCase().endsWith(".xls")) {
      toast.info(
        locale === "hi"
          ? "XLSX फ़ाइल चुनी गई — प्रोटोटाइप में वास्तविक XLSX पार्सिंग बैकएंड (OpenPyXL) चरण में होगी। नमूना पूर्वावलोकन लोड किया गया।"
          : "XLSX selected — real XLSX parsing runs server-side in backend phase (OpenPyXL). Loaded sample preview."
      );
      setRows(validateCsvText(SAMPLE_LEGACY_CSV));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result ?? "");
      const parsed = validateCsvText(text);
      if (parsed.length === 0) {
        toast.error(locale === "hi" ? "अमान्य या खाली CSV फ़ाइल।" : "Invalid or empty CSV file.");
        return;
      }
      setRows(parsed);
      toast.success(locale === "hi" ? `${parsed.length} पंक्तियाँ विश्लेषित की गईं।` : `Parsed ${parsed.length} rows.`);
    };
    reader.readAsText(file);
  };

  const handleDryRun = () => {
    if (rows.length === 0) return;
    const entry: MigrationBatchHistory = {
      id: `BATCH-DEMO-${String(history.length + 1).padStart(3, "0")}`,
      fileName,
      runAt: new Date().toLocaleString("en-IN"),
      totalRows: rows.length,
      validRows: validCount,
      duplicateRows: dupCount,
      invalidRows: invalidCount,
      mode: "dry_run_demo",
    };
    setHistory((prev) => [entry, ...prev]);
    toast.success(
      locale === "hi"
        ? `ड्राई-रन पूर्ण (${entry.id}) — कोई वास्तविक रिकॉर्ड संशोधित नहीं हुआ।`
        : `Dry-run simulation recorded (${entry.id}) — no live application records modified.`
    );
  };

  return (
    <GovShell mode="admin">
      <PageHeader
        title={locale === "hi" ? "ऐतिहासिक डेटा माइग्रेशन डेमो (2001–2026)" : "Legacy Data Migration Demo (2001–2026)"}
        subtitle={
          locale === "hi"
            ? `विभागीय स्पष्टीकरण अनुसार लगभग ${formatNumber(DEPARTMENT_CAPACITY_BASELINE.estimatedLegacyRecords2001To2026, locale)} ऐतिहासिक रिकॉर्ड के लिए पूर्वावलोकन एवं सत्यापन कार्यप्रवाह।`
            : `Staging, validation, and duplicate-detection prototype for ~${formatNumber(DEPARTMENT_CAPACITY_BASELINE.estimatedLegacyRecords2001To2026, locale)} historical records (2001–2026).`
        }
        actions={
          <Button onClick={handleDryRun}>
            <Play className="h-4 w-4" />
            {locale === "hi" ? "ड्राई-रन सिमुलेशन चलाएं" : "Run Dry-Run Simulation"}
          </Button>
        }
      />

      {/* Explicit Demo Caveat */}
      <div className="mb-6 flex items-start gap-2.5 rounded-sm border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
        <div>
          <strong className="font-bold">
            {locale === "hi" ? "डेमो पूर्वावलोकन — वास्तविक माइग्रेशन नहीं:" : "Demo Preview Only — Not Actual Migration:"}
          </strong>{" "}
          {locale === "hi"
            ? "यह मॉड्यूल केवल डेटा क्लीनिंग, मैपिंग और त्रुटि पहचान का प्रदर्शन करता है। वास्तविक 50,000 रिकॉर्ड माइग्रेशन बैकएंड/ITDA चरण में निष्पादित होगा और इस डेमो से वर्तमान आवेदन डेटा प्रभावित नहीं होता।"
            : "This module demonstrates cleansing, mapping, and error reporting using mock data only. Actual migration of ~50,000 records will execute during backend/ITDA rollout and does not modify existing prototype records."}
        </div>
      </div>

      {/* KPIs */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label={locale === "hi" ? "लक्ष्य ऐतिहासिक स्कोप" : "Target Scope (2001–2026)"} value={`~${formatNumber(50000, locale)}`} icon={<Database className="h-5 w-5" />} tone="navy" />
        <KpiCard label={locale === "hi" ? "बैच में वैध रिकॉर्ड" : "Valid in Current Batch"} value={validCount} icon={<CheckCircle2 className="h-5 w-5" />} tone="green" />
        <KpiCard label={locale === "hi" ? "डुप्लिकेट चिह्नित" : "Duplicates Flagged"} value={dupCount} icon={<AlertTriangle className="h-5 w-5" />} tone="amber" />
        <KpiCard label={locale === "hi" ? "अमान्य पंक्तियाँ" : "Invalid Rows"} value={invalidCount} icon={<XCircle className="h-5 w-5" />} tone="red" />
      </div>

      {/* Upload + Column Mapping */}
      <div className="mb-6 grid gap-6 lg:grid-cols-2">
        <Card className="p-5 space-y-4">
          <div className="flex items-center justify-between border-b pb-2">
            <h2 className="flex items-center gap-2 text-sm font-bold text-[#112169]">
              <FileSpreadsheet className="h-4 w-4" />
              {locale === "hi" ? "1. CSV / XLSX फ़ाइल अपलोड (डेमो)" : "1. Upload CSV / XLSX File (Demo)"}
            </h2>
            <Badge variant="amber">{locale === "hi" ? "सिम्युलेटेड" : "Simulated"}</Badge>
          </div>
          <p className="text-xs text-slate-600">
            {locale === "hi"
              ? "वर्तमान सक्रिय फ़ाइल:"
              : "Active batch file:"}{" "}
            <span className="font-mono font-semibold text-[#112169]">{fileName}</span>
          </p>
          <div className="flex flex-wrap gap-2">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm bg-[#112169] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0b1648]">
              <Upload className="h-3.5 w-3.5" />
              {locale === "hi" ? "CSV / XLSX चुनें" : "Select CSV / XLSX"}
              <input type="file" accept=".csv,.xlsx,.xls" className="hidden" onChange={handleFileUpload} />
            </label>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setFileName("sample_legacy_2001_2026.csv");
                setRows(validateCsvText(SAMPLE_LEGACY_CSV));
                toast.info(locale === "hi" ? "नमूना 2001–2026 बैच पुनः लोड किया गया।" : "Sample 2001–2026 batch reloaded.");
              }}
            >
              {locale === "hi" ? "नमूना डेटा लोड करें" : "Load Sample Batch"}
            </Button>
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="mb-3 border-b pb-2 text-sm font-bold text-[#112169]">
            {locale === "hi" ? "2. कॉलम मैपिंग पूर्वावलोकन" : "2. Column Mapping Preview"}
          </h2>
          <div className="grid gap-1.5 text-xs">
            {COLUMN_MAPPINGS.map((m) => (
              <div key={m.source} className="flex items-center justify-between rounded bg-[#eef2fb]/70 px-2.5 py-1.5">
                <span className="font-mono font-semibold text-[#112169]">{m.source}</span>
                <span className="text-slate-400">→</span>
                <span className="text-slate-700">{m.target}</span>
                <Badge variant={m.required ? "red" : "neutral"} className="text-[10px]">
                  {m.required ? (locale === "hi" ? "अनिवार्य" : "Req") : (locale === "hi" ? "वैकल्पिक" : "Opt")}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Preview Table + Invalid Report */}
      <Card className="mb-6 overflow-hidden">
        <div className="border-b px-5 py-3">
          <h2 className="text-sm font-bold text-[#112169]">
            {locale === "hi" ? "3. सत्यापन, डुप्लिकेट एवं अमान्य पंक्ति रिपोर्ट" : "3. Validation, Duplicate & Invalid Row Report"}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 uppercase text-slate-500">
              <tr>
                <th className="px-3 py-2.5">#</th>
                <th className="px-3 py-2.5">Legacy ID</th>
                <th className="px-3 py-2.5">{locale === "hi" ? "वर्ष" : "Year"}</th>
                <th className="px-3 py-2.5">{locale === "hi" ? "आवेदक नाम" : "Applicant Name"}</th>
                <th className="px-3 py-2.5">{locale === "hi" ? "जनपद" : "District"}</th>
                <th className="px-3 py-2.5">{locale === "hi" ? "राशि" : "Cost"}</th>
                <th className="px-3 py-2.5">{locale === "hi" ? "सत्यापन" : "State"}</th>
                <th className="px-3 py-2.5">{locale === "hi" ? "पाए गए मुद्दे" : "Issues"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r) => (
                <tr key={`${r.rowNum}-${r.legacyId}`} className={r.validationState !== "valid" ? "bg-amber-50/40" : ""}>
                  <td className="px-3 py-2 text-slate-500">{r.rowNum}</td>
                  <td className="px-3 py-2 font-mono font-semibold text-[#112169]">{r.legacyId || "—"}</td>
                  <td className="px-3 py-2">{r.year || "—"}</td>
                  <td className="px-3 py-2">{r.applicantName || <span className="text-red-600">—</span>}</td>
                  <td className="px-3 py-2 font-mono">{r.districtCode || "—"}</td>
                  <td className="px-3 py-2">{Number(r.projectCost) > 0 ? formatCurrencyINR(Number(r.projectCost), locale) : r.projectCost}</td>
                  <td className="px-3 py-2">
                    <Badge variant={r.validationState === "valid" ? "green" : r.validationState === "duplicate" ? "amber" : "red"}>
                      {r.validationState}
                    </Badge>
                  </td>
                  <td className="px-3 py-2 text-slate-600">{r.issues.join("; ") || "OK"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Migration History */}
      <Card className="overflow-hidden">
        <div className="border-b px-5 py-3">
          <h2 className="text-sm font-bold text-[#112169]">
            {locale === "hi" ? "4. माइग्रेशन ड्राई-रन इतिहास" : "4. Migration Dry-Run History"}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 uppercase text-slate-500">
              <tr>
                <th className="px-4 py-2.5">Batch ID</th>
                <th className="px-4 py-2.5">{locale === "hi" ? "फ़ाइल" : "File"}</th>
                <th className="px-4 py-2.5">{locale === "hi" ? "समय" : "Timestamp"}</th>
                <th className="px-4 py-2.5">{locale === "hi" ? "कुल / वैध / डुप्लिकेट / अमान्य" : "Total / Valid / Dup / Invalid"}</th>
                <th className="px-4 py-2.5">{locale === "hi" ? "मोड" : "Mode"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {history.map((h) => (
                <tr key={h.id}>
                  <td className="px-4 py-2.5 font-mono font-semibold text-[#112169]">{h.id}</td>
                  <td className="px-4 py-2.5 font-mono">{h.fileName}</td>
                  <td className="px-4 py-2.5 text-slate-500">{h.runAt}</td>
                  <td className="px-4 py-2.5">{h.totalRows} / {h.validRows} / {h.duplicateRows} / {h.invalidRows}</td>
                  <td className="px-4 py-2.5"><Badge variant="amber">dry_run_demo</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </GovShell>
  );
}
