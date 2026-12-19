"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type {
  ApplicationRecord,
  ApplicationStatus,
  AuditLogEntry,
  DemoUser,
  DisbursementTranche,
  DocumentRecord,
  FundingComponentBreakdown,
  GrievanceItem,
  Locale,
  NoticeItem,
  NotificationItem,
  Scheme,
  SchemeRuleVersion,
  TrainingBatch,
  TrainingProvider,
  UserRole,
} from "@/types";
import { MOCK_APPLICATIONS, MOCK_AUDIT_LOGS, MOCK_GRIEVANCES, MOCK_NOTIFICATIONS } from "@/data/mock/applications";
import { MOCK_NOTICES } from "@/data/mock/notices";
import { MOCK_SCHEMES } from "@/data/mock/schemes";
import { MOCK_TRAINING_BATCHES, MOCK_TRAINING_PROVIDERS } from "@/data/mock/training";
import { MOCK_DEMO_USERS } from "@/data/mock/users";

interface PortalState {
  locale: Locale;
  currentUser: DemoUser | null;
  users: DemoUser[];
  schemes: Scheme[];
  applications: ApplicationRecord[];
  grievances: GrievanceItem[];
  notifications: NotificationItem[];
  auditLogs: AuditLogEntry[];
  notices: NoticeItem[];
  trainingBatches: TrainingBatch[];
  trainingProviders: TrainingProvider[];

  // Actions
  setLocale: (locale: Locale) => void;
  loginAsUser: (userId: string) => void;
  loginAsRole: (role: UserRole) => void;
  registerDemoApplicant: (data: { name: string; mobile: string; email?: string; districtCode: string; blockCode?: string }) => DemoUser;
  logout: () => void;

  // Applications
  saveDraftApplication: (app: Partial<ApplicationRecord> & { schemeCode: ApplicationRecord["schemeCode"]; formId: ApplicationRecord["formId"] }) => ApplicationRecord;
  submitApplication: (appId: string, declarationAccepted: boolean) => ApplicationRecord | null;
  updateApplicationStatus: (params: {
    appId: string;
    toStatus: ApplicationStatus;
    action: string;
    reasonCode?: string;
    remarkHi: string;
    remarkEn: string;
    nextOwnerRole?: UserRole;
    deficiency?: { fieldIds: string[]; docCodes: string[]; reasonCode: string; messageHi: string; messageEn: string };
    committeeDecision?: ApplicationRecord["committeeDecision"];
    funding?: FundingComponentBreakdown;
  }) => void;
  respondToDeficiency: (appId: string, deficiencyId: string, responseText: string, doc?: DocumentRecord) => void;
  verifyDocument: (appId: string, docId: string, status: DocumentRecord["verificationStatus"], remarkHi: string, remarkEn: string) => void;
  addDocumentToApplication: (appId: string, doc: DocumentRecord) => void;
  recordDisbursement: (appId: string, tranche: Omit<DisbursementTranche, "id" | "applicationId">) => void;

  // Grievances & notifications
  submitGrievance: (g: Omit<GrievanceItem, "id" | "ticketNo" | "createdAt" | "updatedAt" | "status">) => GrievanceItem;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // Admin & Training
  addSchemeRuleVersion: (schemeCode: Scheme["code"], version: SchemeRuleVersion) => void;
  toggleNoticeActive: (noticeId: string) => void;
  addNotice: (notice: Omit<NoticeItem, "id">) => void;
  updateBatchAttendance: (batchId: string, attendanceAvgPct: number, status?: TrainingBatch["status"]) => void;
  updateProviderStatus: (providerId: string, status: TrainingProvider["empanelmentStatus"], score?: number) => void;
  assignOfficer: (appId: string, officerId: string) => void;

  // Demo reset
  resetDemoData: () => void;
}

const initialSeed = () => ({
  locale: "hi" as Locale,
  currentUser: MOCK_DEMO_USERS[0],
  users: structuredClone(MOCK_DEMO_USERS),
  schemes: structuredClone(MOCK_SCHEMES),
  applications: structuredClone(MOCK_APPLICATIONS),
  grievances: structuredClone(MOCK_GRIEVANCES),
  notifications: structuredClone(MOCK_NOTIFICATIONS),
  auditLogs: structuredClone(MOCK_AUDIT_LOGS),
  notices: structuredClone(MOCK_NOTICES),
  trainingBatches: structuredClone(MOCK_TRAINING_BATCHES),
  trainingProviders: structuredClone(MOCK_TRAINING_PROVIDERS),
});

export const usePortalStore = create<PortalState>()(
  persist(
    (set, get) => ({
      ...initialSeed(),

      setLocale: (locale) => set({ locale }),

      loginAsUser: (userId) => {
        const user = get().users.find((u) => u.id === userId) ?? MOCK_DEMO_USERS[0];
        set({ currentUser: user });
      },

      loginAsRole: (role) => {
        const user = get().users.find((u) => u.role === role) ?? MOCK_DEMO_USERS[0];
        set({ currentUser: user });
      },

      registerDemoApplicant: ({ name, mobile, email, districtCode, blockCode }) => {
        const id = `usr-demo-${Date.now()}`;
        const newUser: DemoUser = {
          id,
          name: { hi: name, en: name },
          email: email || `${mobile}@demo.invalid`,
          mobile,
          role: "applicant",
          designation: { hi: "आवेदक / लाभार्थी (डेमो)", en: "Applicant / Beneficiary (Demo)" },
          districtCode,
          blockCode,
          maskedId: `XXXX-XXXX-${mobile.slice(-4)}`,
          active: true,
        };
        set((state) => ({
          users: [...state.users, newUser],
          currentUser: newUser,
          auditLogs: [
            {
              id: `aud-${Date.now()}`,
              timestamp: new Date().toISOString(),
              actorId: id,
              actorName: name,
              actorRole: "applicant",
              action: "DEMO_REGISTER",
              entityType: "user",
              entityId: id,
              summary: { hi: `नया डेमो आवेदक पंजीकृत: ${name}`, en: `New demo applicant registered: ${name}` },
            },
            ...state.auditLogs,
          ],
        }));
        return newUser;
      },

      logout: () => set({ currentUser: null }),

      saveDraftApplication: (input) => {
        const state = get();
        const user = state.currentUser ?? state.users[0];
        const scheme = state.schemes.find((s) => s.code === input.schemeCode);
        const now = new Date().toISOString();

        if (input.id) {
          const existing = state.applications.find((a) => a.id === input.id);
          if (existing) {
            const updated: ApplicationRecord = {
              ...existing,
              ...input,
              updatedAt: now,
              formData: { ...existing.formData, ...(input.formData ?? {}) },
            };
            set({
              applications: state.applications.map((a) => (a.id === input.id ? updated : a)),
            });
            return updated;
          }
        }

        const seq = String(state.applications.length + 1).padStart(4, "0");
        const id = `app-${Date.now()}`;
        const newApp: ApplicationRecord = {
          id,
          referenceNumber: `DRAFT-2026-${seq}`,
          schemeCode: input.schemeCode,
          schemeVersion: scheme?.currentVersion ?? "v1.0-demo",
          formId: input.formId,
          applicantId: user.id,
          applicantName: input.applicantName || user.name.en,
          applicantMobile: input.applicantMobile || user.mobile,
          maskedAadhaar: input.maskedAadhaar || user.maskedId || "XXXX-XXXX-0000",
          category: input.category || "SC",
          residenceType: input.residenceType || "urban",
          districtCode: input.districtCode || user.districtCode || "DDN",
          blockCode: input.blockCode || user.blockCode || "DDN-RAI",
          bankBranchCode: input.bankBranchCode,
          projectTitle: input.projectTitle || "Untitled Project (Draft)",
          economicActivity: input.economicActivity || "trade",
          projectCost: Number(input.projectCost || 0),
          financialYear: "2026-27",
          status: "draft",
          currentOwnerRole: "applicant",
          updatedAt: now,
          returnCount: 0,
          formData: input.formData ?? {},
          documents: input.documents ?? [],
          deficiencies: [],
          timeline: [],
          disbursements: [],
        };

        set({ applications: [newApp, ...state.applications] });
        return newApp;
      },

      submitApplication: (appId, declarationAccepted) => {
        if (!declarationAccepted) return null;
        const state = get();
        const existing = state.applications.find((a) => a.id === appId);
        if (!existing) return null;

        const scheme = state.schemes.find((s) => s.code === existing.schemeCode);
        const activeRule = scheme?.versions.find((v) => v.version === existing.schemeVersion) ?? scheme?.versions[0];
        const routeToBdo =
          activeRule?.requiresBdoForRuralBpl &&
          existing.residenceType === "rural" &&
          String(existing.formData["isBpl"] ?? "") === "yes";
        const nextStatus: ApplicationStatus =
          existing.formId === "FORM_TRAINING"
            ? "submitted"
            : routeToBdo
              ? "block_verification"
              : "under_scrutiny";
        const nextOwner: UserRole =
          existing.formId === "FORM_TRAINING"
            ? "training_officer"
            : routeToBdo
              ? "block_officer"
              : "district_officer";

        const prefix =
          existing.schemeCode === "PM_AJAY_IND"
            ? "PMJ"
            : existing.schemeCode === "JEEVIKA_AVSAR"
              ? "JV"
              : existing.schemeCode === "SHILPI_GRAM"
                ? "SHL"
                : existing.schemeCode === "SCST_SES"
                  ? "SES"
                  : existing.schemeCode === "NAT_CORP"
                    ? "NC"
                    : "APP";

        const newRef = existing.referenceNumber.startsWith("DRAFT-")
          ? `UKBVVN-${prefix}-2026-${String(Math.floor(1000 + Math.random() * 8999))}`
          : existing.referenceNumber;
        const now = new Date().toISOString();
        const actor = state.currentUser ?? state.users[0];

        const updated: ApplicationRecord = {
          ...existing,
          referenceNumber: newRef,
          status: nextStatus,
          currentOwnerRole: nextOwner,
          submittedAt: now,
          updatedAt: now,
          timeline: [
            ...existing.timeline,
            {
              id: `evt-${Date.now()}`,
              applicationId: appId,
              timestamp: now,
              actorId: actor.id,
              actorName: actor.name,
              actorRole: actor.role,
              fromStatus: existing.status,
              toStatus: nextStatus,
              action: "submit",
              remark: routeToBdo
                ? { hi: "आवेदन जमा। ग्रामीण + BPL नियम के अंतर्गत BDO को अग्रेषित।", en: "Submitted. Routed to BDO under rural + BPL rule." }
                : { hi: "आवेदन सफलतापूर्वक जमा किया गया।", en: "Application submitted successfully." },
              applicantVisible: true,
            },
          ],
        };

        set({
          applications: state.applications.map((a) => (a.id === appId ? updated : a)),
          notifications: [
            {
              id: `ntf-${Date.now()}`,
              userId: existing.applicantId,
              title: { hi: "आवेदन जमा पावती (सिम्युलेटेड)", en: "Application Submitted (Simulated)" },
              message: {
                hi: `आपका आवेदन ${newRef} सफलतापूर्वक जमा हो गया है।`,
                en: `Your application ${newRef} has been submitted successfully.`,
              },
              timestamp: now,
              read: false,
              channel: "sms_mock",
              relatedAppRef: newRef,
            },
            ...state.notifications,
          ],
          auditLogs: [
            {
              id: `aud-${Date.now()}`,
              timestamp: now,
              actorId: actor.id,
              actorName: actor.name.en,
              actorRole: actor.role,
              action: "APPLICATION_SUBMITTED",
              entityType: "application",
              entityId: newRef,
              summary: {
                hi: `आवेदन ${newRef} नियम संस्करण ${existing.schemeVersion} के साथ जमा।`,
                en: `Application ${newRef} submitted with rule version ${existing.schemeVersion}.`,
              },
            },
            ...state.auditLogs,
          ],
        });

        return updated;
      },

      updateApplicationStatus: ({ appId, toStatus, action, reasonCode, remarkHi, remarkEn, nextOwnerRole, deficiency, committeeDecision, funding }) => {
        const state = get();
        const existing = state.applications.find((a) => a.id === appId);
        if (!existing) return;
        const actor = state.currentUser ?? state.users[0];
        const now = new Date().toISOString();

        const updated: ApplicationRecord = {
          ...existing,
          status: toStatus,
          currentOwnerRole: nextOwnerRole ?? existing.currentOwnerRole,
          updatedAt: now,
          returnCount: toStatus === "deficiency_raised" ? existing.returnCount + 1 : existing.returnCount,
          committeeDecision: committeeDecision ?? existing.committeeDecision,
          funding: funding ?? existing.funding,
          deficiencies: deficiency
            ? [
                ...existing.deficiencies,
                {
                  id: `def-${Date.now()}`,
                  applicationId: appId,
                  raisedBy: actor.id,
                  raisedAt: now,
                  fieldIds: deficiency.fieldIds,
                  docCodes: deficiency.docCodes,
                  reasonCode: deficiency.reasonCode,
                  message: { hi: deficiency.messageHi, en: deficiency.messageEn },
                  status: "open",
                },
              ]
            : existing.deficiencies,
          timeline: [
            ...existing.timeline,
            {
              id: `evt-${Date.now()}`,
              applicationId: appId,
              timestamp: now,
              actorId: actor.id,
              actorName: actor.name,
              actorRole: actor.role,
              fromStatus: existing.status,
              toStatus,
              action,
              reasonCode,
              remark: { hi: remarkHi, en: remarkEn },
              applicantVisible: true,
            },
          ],
        };

        set({
          applications: state.applications.map((a) => (a.id === appId ? updated : a)),
          notifications: [
            {
              id: `ntf-${Date.now()}`,
              userId: existing.applicantId,
              title: { hi: `स्थिति अपडेट: ${existing.referenceNumber}`, en: `Status Update: ${existing.referenceNumber}` },
              message: { hi: remarkHi, en: remarkEn },
              timestamp: now,
              read: false,
              channel: "portal",
              relatedAppRef: existing.referenceNumber,
            },
            ...state.notifications,
          ],
          auditLogs: [
            {
              id: `aud-${Date.now()}`,
              timestamp: now,
              actorId: actor.id,
              actorName: actor.name.en,
              actorRole: actor.role,
              action: action.toUpperCase(),
              entityType: "application",
              entityId: existing.referenceNumber,
              summary: { hi: remarkHi, en: remarkEn },
            },
            ...state.auditLogs,
          ],
        });
      },

      respondToDeficiency: (appId, deficiencyId, responseText, doc) => {
        const state = get();
        const existing = state.applications.find((a) => a.id === appId);
        if (!existing) return;
        const actor = state.currentUser ?? state.users[0];
        const now = new Date().toISOString();

        const updated: ApplicationRecord = {
          ...existing,
          status: "correction_submitted",
          currentOwnerRole: "district_officer",
          updatedAt: now,
          documents: doc ? [...existing.documents, doc] : existing.documents,
          deficiencies: existing.deficiencies.map((d) =>
            d.id === deficiencyId
              ? { ...d, status: "resolved", applicantResponse: responseText, resolvedAt: now }
              : d
          ),
          timeline: [
            ...existing.timeline,
            {
              id: `evt-${Date.now()}`,
              applicationId: appId,
              timestamp: now,
              actorId: actor.id,
              actorName: actor.name,
              actorRole: actor.role,
              fromStatus: existing.status,
              toStatus: "correction_submitted",
              action: "resubmit_correction",
              remark: { hi: `संशोधन जमा: ${responseText}`, en: `Correction submitted: ${responseText}` },
              applicantVisible: true,
            },
          ],
        };

        set({
          applications: state.applications.map((a) => (a.id === appId ? updated : a)),
          auditLogs: [
            {
              id: `aud-${Date.now()}`,
              timestamp: now,
              actorId: actor.id,
              actorName: actor.name.en,
              actorRole: actor.role,
              action: "CORRECTION_SUBMITTED",
              entityType: "application",
              entityId: existing.referenceNumber,
              summary: { hi: "आवेदक ने कमी का उत्तर व दस्तावेज़ पुनः जमा किए।", en: "Applicant submitted correction response." },
            },
            ...state.auditLogs,
          ],
        });
      },

      verifyDocument: (appId, docId, status, remarkHi, remarkEn) => {
        set((state) => ({
          applications: state.applications.map((app) =>
            app.id === appId
              ? {
                  ...app,
                  documents: app.documents.map((d) =>
                    d.id === docId
                      ? { ...d, verificationStatus: status, verifierRemark: { hi: remarkHi, en: remarkEn } }
                      : d
                  ),
                }
              : app
          ),
        }));
      },

      addDocumentToApplication: (appId, doc) => {
        set((state) => ({
          applications: state.applications.map((app) =>
            app.id === appId ? { ...app, documents: [...app.documents, doc] } : app
          ),
        }));
      },

      recordDisbursement: (appId, tranche) => {
        const state = get();
        const existing = state.applications.find((a) => a.id === appId);
        if (!existing) return;
        const actor = state.currentUser ?? state.users[0];
        const newTranche: DisbursementTranche = {
          id: `dis-${Date.now()}`,
          applicationId: appId,
          ...tranche,
        };
        const updatedTranches = [...existing.disbursements, newTranche];
        const totalReleased = updatedTranches
          .filter((t) => t.status === "released")
          .reduce((acc, t) => acc + t.amount, 0);
        const approvedCost = existing.funding?.approvedProjectCost ?? existing.projectCost;
        const newStatus: ApplicationStatus =
          approvedCost > 0 && totalReleased >= approvedCost ? "disbursed" : "disbursement_in_progress";

        set({
          applications: state.applications.map((a) =>
            a.id === appId
              ? {
                  ...a,
                  status: newStatus,
                  disbursements: updatedTranches,
                  updatedAt: new Date().toISOString(),
                }
              : a
          ),
          auditLogs: [
            {
              id: `aud-${Date.now()}`,
              timestamp: new Date().toISOString(),
              actorId: actor.id,
              actorName: actor.name.en,
              actorRole: actor.role,
              action: "DISBURSEMENT_RECORDED",
              entityType: "finance",
              entityId: existing.referenceNumber,
              summary: {
                hi: `₹${tranche.amount.toLocaleString("en-IN")} (${tranche.utrReference}) किस्त दर्ज।`,
                en: `Disbursement tranche ₹${tranche.amount.toLocaleString("en-IN")} (${tranche.utrReference}) recorded.`,
              },
            },
            ...state.auditLogs,
          ],
        });
      },

      submitGrievance: (g) => {
        const now = new Date().toISOString();
        const item: GrievanceItem = {
          id: `grv-${Date.now()}`,
          ticketNo: `GRV-UKB-2026-${String(Math.floor(100 + Math.random() * 899))}`,
          createdAt: now,
          updatedAt: now,
          status: "open",
          ...g,
        };
        set((state) => ({ grievances: [item, ...state.grievances] }));
        return item;
      },

      markNotificationRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
        })),

      markAllNotificationsRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
        })),

      addSchemeRuleVersion: (schemeCode, version) => {
        const state = get();
        const actor = state.currentUser ?? state.users[0];
        set({
          schemes: state.schemes.map((s) =>
            s.code === schemeCode
              ? {
                  ...s,
                  currentVersion: version.version,
                  versions: [version, ...s.versions],
                }
              : s
          ),
          auditLogs: [
            {
              id: `aud-${Date.now()}`,
              timestamp: new Date().toISOString(),
              actorId: actor.id,
              actorName: actor.name.en,
              actorRole: actor.role,
              action: "RULE_VERSION_CREATED",
              entityType: "scheme",
              entityId: schemeCode,
              summary: {
                hi: `${schemeCode} के लिए नया नियम संस्करण ${version.version} जोड़ा गया।`,
                en: `New rule version ${version.version} created for ${schemeCode}.`,
              },
            },
            ...state.auditLogs,
          ],
        });
      },

      toggleNoticeActive: (noticeId) =>
        set((state) => ({
          notices: state.notices.map((n) => (n.id === noticeId ? { ...n, active: !n.active } : n)),
        })),

      addNotice: (notice) =>
        set((state) => ({
          notices: [{ id: `ntc-${Date.now()}`, ...notice }, ...state.notices],
        })),

      updateBatchAttendance: (batchId, attendanceAvgPct, status) =>
        set((state) => ({
          trainingBatches: state.trainingBatches.map((b) =>
            b.id === batchId ? { ...b, attendanceAvgPct, status: status ?? b.status } : b
          ),
        })),

      updateProviderStatus: (providerId, status, score) =>
        set((state) => ({
          trainingProviders: state.trainingProviders.map((p) =>
            p.id === providerId
              ? { ...p, empanelmentStatus: status, technicalScore: score ?? p.technicalScore }
              : p
          ),
        })),

      assignOfficer: (appId, officerId) =>
        set((state) => ({
          applications: state.applications.map((a) =>
            a.id === appId ? { ...a, assignedOfficerId: officerId, updatedAt: new Date().toISOString() } : a
          ),
        })),

      resetDemoData: () => set({ ...initialSeed() }),
    }),
    {
      name: "ukbvvn-portal-demo-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        locale: state.locale,
        currentUser: state.currentUser,
        users: state.users,
        schemes: state.schemes,
        applications: state.applications,
        grievances: state.grievances,
        notifications: state.notifications,
        auditLogs: state.auditLogs,
        notices: state.notices,
        trainingBatches: state.trainingBatches,
        trainingProviders: state.trainingProviders,
      }),
    }
  )
);
