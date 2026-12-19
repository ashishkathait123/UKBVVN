export type Locale = "hi" | "en";

export interface BilingualText {
  hi: string;
  en: string;
}

export type UserRole =
  | "applicant"
  | "assisted_operator"
  | "block_officer"
  | "district_officer"
  | "committee_member"
  | "bank_officer"
  | "state_officer"
  | "finance_officer"
  | "training_officer"
  | "training_provider"
  | "auditor"
  | "super_admin";

export type FormId =
  | "FORM_PMAJAY"
  | "FORM_SES"
  | "FORM_NC"
  | "FORM_AVEDAN"
  | "FORM_TRAINING"
  | "FORM_PROVIDER";

export type SchemeCode =
  | "PM_AJAY_IND"
  | "PM_AJAY_CLUSTER"
  | "JEEVIKA_AVSAR"
  | "SCST_SES"
  | "NAT_CORP"
  | "URBAN_SHOP"
  | "SHILPI_GRAM"
  | "SMILE_REHAB";

export type SchemeType =
  | "loan"
  | "grant"
  | "training"
  | "infrastructure"
  | "artisan"
  | "rehabilitation";

export type ApplicationStatus =
  | "draft"
  | "submitted"
  | "under_scrutiny"
  | "deficiency_raised"
  | "correction_submitted"
  | "block_verification"
  | "under_verification"
  | "committee_pending"
  | "committee_deferred"
  | "recommended"
  | "forwarded_to_bank"
  | "bank_appraisal"
  | "approved"
  | "partially_approved"
  | "rejected"
  | "sanctioned"
  | "budget_hold"
  | "disbursement_in_progress"
  | "disbursed"
  | "closed"
  | "withdrawn"
  | "duplicate_flagged";

export type ResidenceType = "rural" | "urban";
export type IncomePeriod = "annual" | "monthly";
export type SocialCategory = "SC" | "ST" | "OBC" | "Safai_Karamchari" | "Divyang" | "General";

export interface DemoUser {
  id: string;
  name: BilingualText;
  email: string;
  mobile: string;
  role: UserRole;
  designation: BilingualText;
  districtCode?: string;
  blockCode?: string;
  bankCode?: string;
  bankName?: BilingualText;
  providerId?: string;
  maskedId?: string;
  active: boolean;
}

export interface District {
  code: string;
  name: BilingualText;
  region: "garhwal" | "kumaon";
  terrain: "plain" | "hill" | "mixed";
  blocks: Array<{ code: string; name: BilingualText }>;
  dswOfficerName: string;
  activeApplicationsCount?: number;
}

export interface BankBranch {
  code: string;
  bankName: BilingualText;
  branchName: BilingualText;
  ifsc: string;
  districtCode: string;
}

export interface SchemeRuleVersion {
  version: string;
  effectiveFrom: string;
  effectiveTo?: string;
  status: "active_demo" | "draft" | "retired";
  isConfirmedPolicy: boolean;
  sourceNote: BilingualText;
  conflictWarning?: BilingualText;
  requiresBdoForRuralBpl: boolean;
  allowedCategories: SocialCategory[];
  minAge?: number;
  maxAge?: number;
  incomeLimitRural?: number;
  incomeLimitUrban?: number;
  incomePeriodNote: IncomePeriod;
  minProjectCost?: number;
  maxProjectCost?: number;
  sampleGrantCap?: number;
  sampleMarginMoneyPct?: number;
  sampleBankLoanPct?: number;
  sampleInterestRateNote?: BilingualText;
  updatedBy: string;
  updatedAt: string;
}

export interface Scheme {
  code: SchemeCode;
  name: BilingualText;
  shortName: BilingualText;
  summary: BilingualText;
  description: BilingualText;
  type: SchemeType;
  formId: FormId;
  intakeStatus: "open_demo" | "limited_demo" | "closed_demo";
  targetGroups: BilingualText[];
  requiredDocuments: Array<{
    id: string;
    label: BilingualText;
    required: "mandatory" | "conditional" | "optional";
    conditionNote?: BilingualText;
  }>;
  fundingHighlights: BilingualText[];
  sourceReference: string;
  conflictBadge?: BilingualText;
  currentVersion: string;
  versions: SchemeRuleVersion[];
}

export interface DocumentRecord {
  id: string;
  applicationId: string;
  docCode: string;
  label: BilingualText;
  fileName: string;
  fileSizeKb: number;
  mimeType: string;
  version: number;
  uploadedAt: string;
  uploadedBy: string;
  verificationStatus: "pending" | "verified" | "deficiency" | "replaced";
  verifierRemark?: BilingualText;
  previewDataUrl?: string;
}

export interface WorkflowEvent {
  id: string;
  applicationId: string;
  timestamp: string;
  actorId: string;
  actorName: BilingualText;
  actorRole: UserRole;
  fromStatus: ApplicationStatus | null;
  toStatus: ApplicationStatus;
  action: string;
  reasonCode?: string;
  remark: BilingualText;
  applicantVisible: boolean;
}

export interface DeficiencyRecord {
  id: string;
  applicationId: string;
  raisedBy: string;
  raisedAt: string;
  fieldIds: string[];
  docCodes: string[];
  reasonCode: string;
  message: BilingualText;
  status: "open" | "resolved";
  applicantResponse?: string;
  resolvedAt?: string;
}

export interface FundingComponentBreakdown {
  requestedProjectCost: number;
  approvedProjectCost: number;
  bankLoanRequested: number;
  bankLoanSanctioned: number;
  marginMoneyLoan: number;
  marginMoneyStatus: "pending" | "approved" | "budget_hold" | "disbursed" | "na";
  governmentGrant: number;
  grantStatus: "pending" | "approved" | "budget_hold" | "disbursed" | "na";
  beneficiaryContribution: number;
  bankInterestRate?: number;
  repaymentFrequency?: "monthly" | "quarterly";
  sanctionDate?: string;
  bankSanctionRef?: string;
  scpSerialNo?: string;
  registerPageNo?: string;
}

export interface DisbursementTranche {
  id: string;
  applicationId: string;
  component: "bank_loan" | "margin_money" | "grant";
  amount: number;
  utrReference: string;
  releaseDate: string;
  status: "released" | "in_progress" | "failed" | "reversed";
  remarks: BilingualText;
}

export interface CommitteeDecision {
  id: string;
  meetingRef: string;
  meetingDate: string;
  quorumMet: boolean;
  membersPresent: string[];
  decision: "selected" | "deferred" | "not_selected";
  minutesRef: string;
  remarks: BilingualText;
  nextReviewDate?: string;
}

export interface ApplicationRecord {
  id: string;
  referenceNumber: string;
  schemeCode: SchemeCode;
  schemeVersion: string;
  formId: FormId;
  applicantId: string;
  applicantName: string;
  applicantMobile: string;
  maskedAadhaar: string;
  category: SocialCategory;
  subCaste?: string;
  residenceType: ResidenceType;
  districtCode: string;
  blockCode: string;
  bankBranchCode?: string;
  projectTitle: string;
  economicActivity: "agriculture" | "allied_agriculture" | "industry" | "trade" | "training";
  projectCost: number;
  financialYear: string;
  status: ApplicationStatus;
  currentOwnerRole: UserRole;
  assignedOfficerId?: string;
  assistedMode?: boolean;
  assistedOperatorId?: string;
  submittedAt?: string;
  updatedAt: string;
  slaDueDate?: string;
  returnCount: number;
  duplicateFlag?: boolean;
  duplicateNote?: BilingualText;
  isHistoricalDemo?: boolean;
  formData: Record<string, unknown>;
  documents: DocumentRecord[];
  deficiencies: DeficiencyRecord[];
  timeline: WorkflowEvent[];
  funding?: FundingComponentBreakdown;
  disbursements: DisbursementTranche[];
  committeeDecision?: CommitteeDecision;
}

export interface TrainingCourse {
  code: string;
  schemeCode: "JEEVIKA_AVSAR" | "SHILPI_GRAM";
  name: BilingualText;
  durationMonths: number;
  category: BilingualText;
  seatsPerBatch: number;
  activeDistricts: string[];
}

export interface TrainingBatch {
  id: string;
  batchCode: string;
  courseCode: string;
  providerId: string;
  districtCode: string;
  venue: BilingualText;
  trainerName: string;
  startDate: string;
  endDate: string;
  capacity: number;
  enrolledCount: number;
  attendanceAvgPct: number;
  status: "upcoming" | "ongoing" | "completed" | "extended";
  beneficiaryRefs: string[];
}

export interface TrainingProvider {
  id: string;
  name: string;
  entityType: BilingualText;
  registrationNumber: string;
  maskedPan: string;
  districtCodes: string[];
  coursesOffered: string[];
  annualTurnoverInr: number;
  emdStatus: "received" | "pending" | "refunded" | "waived_demo";
  emdAmountInr: number;
  mandatoryCriteriaPassed: boolean;
  technicalScore: number;
  hasSeparateToilets: boolean;
  affidavitSubmitted: boolean;
  trainerCount: number;
  empanelmentStatus: "under_review" | "deficiency_raised" | "selected" | "rejected" | "agreement_signed";
  agreementRef?: string;
  noticeRef: string;
  isHistoricalNoticeDerived: boolean;
}

export interface NoticeItem {
  id: string;
  title: BilingualText;
  category: "scheme" | "training" | "tender" | "circular" | "general";
  publishedDate: string;
  isHistorical?: boolean;
  summary: BilingualText;
  referenceNo: string;
  active: boolean;
}

export interface GrievanceItem {
  id: string;
  ticketNo: string;
  applicantId: string;
  applicationRef?: string;
  subject: BilingualText;
  description: string;
  category: "delay" | "document" | "bank" | "technical" | "other";
  status: "open" | "in_progress" | "resolved";
  createdAt: string;
  updatedAt: string;
  resolutionNote?: BilingualText;
  assignedToRole: UserRole;
}

export interface NotificationItem {
  id: string;
  userId: string;
  roleTarget?: UserRole;
  title: BilingualText;
  message: BilingualText;
  timestamp: string;
  read: boolean;
  channel: "portal" | "sms_mock" | "email_mock";
  relatedAppRef?: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actorId: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  entityType: "application" | "document" | "scheme" | "user" | "finance" | "training" | "provider" | "system";
  entityId: string;
  summary: BilingualText;
  metadata?: Record<string, string | number | boolean>;
}

export interface FormFieldConfig {
  id: string;
  sourceRef: string;
  section: string;
  label: BilingualText;
  helpText?: BilingualText;
  type:
    | "text"
    | "number"
    | "currency"
    | "email"
    | "tel"
    | "date"
    | "select"
    | "multiselect"
    | "radio"
    | "checkbox"
    | "textarea"
    | "file"
    | "district"
    | "block"
    | "bank"
    | "declaration";
  required?: boolean;
  options?: Array<{ value: string; label: BilingualText }>;
  conditional?: {
    fieldId: string;
    equals?: string | boolean;
    notEquals?: string | boolean;
  };
  placeholder?: BilingualText;
  pattern?: string;
  min?: number;
  max?: number;
  ownerStage: "applicant" | "office" | "committee" | "bank";
  isUnconfirmedRule?: boolean;
  isSensitive?: boolean;
}

export interface FormSchemaConfig {
  formId: FormId;
  title: BilingualText;
  subtitle: BilingualText;
  sourceFile: string;
  version: string;
  warningBanner?: BilingualText;
  sections: Array<{
    id: string;
    title: BilingualText;
    description?: BilingualText;
    ownerStage: "applicant" | "office" | "committee" | "bank";
  }>;
  fields: FormFieldConfig[];
}
