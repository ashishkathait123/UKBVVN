import type { BankBranch, District } from "@/types";

export const MOCK_DISTRICTS: District[] = [
  {
    code: "DDN",
    name: { hi: "देहरादून", en: "Dehradun" },
    region: "garhwal",
    terrain: "mixed",
    dswOfficerName: "Rajesh Nautiyal (Demo)",
    blocks: [
      { code: "DDN-DOI", name: { hi: "डोईवाला", en: "Doiwala" } },
      { code: "DDN-RAI", name: { hi: "रायपुर", en: "Raipur" } },
      { code: "DDN-VIK", name: { hi: "विकासनगर", en: "Vikasnagar" } },
      { code: "DDN-CHK", name: { hi: "चकराता", en: "Chakrata" } },
    ],
  },
  {
    code: "HDR",
    name: { hi: "हरिद्वार", en: "Haridwar" },
    region: "garhwal",
    terrain: "plain",
    dswOfficerName: "Sunita Rawat (Demo)",
    blocks: [
      { code: "HDR-BHD", name: { hi: "बहादराबाद", en: "Bahadrabad" } },
      { code: "HDR-ROO", name: { hi: "रुड़की", en: "Roorkee" } },
      { code: "HDR-LAK", name: { hi: "लक्सर", en: "Laksar" } },
    ],
  },
  {
    code: "NTL",
    name: { hi: "नैनीताल", en: "Nainital" },
    region: "kumaon",
    terrain: "mixed",
    dswOfficerName: "Harish Chandra Joshi (Demo)",
    blocks: [
      { code: "NTL-HLD", name: { hi: "हल्द्वानी", en: "Haldwani" } },
      { code: "NTL-BHM", name: { hi: "भीमताल", en: "Bhimtal" } },
      { code: "NTL-RMN", name: { hi: "रामनगर", en: "Ramnagar" } },
    ],
  },
  {
    code: "USN",
    name: { hi: "ऊधम सिंह नगर", en: "Udham Singh Nagar" },
    region: "kumaon",
    terrain: "plain",
    dswOfficerName: "Kavita Bisht (Demo)",
    blocks: [
      { code: "USN-RDP", name: { hi: "रुद्रपुर", en: "Rudrapur" } },
      { code: "USN-KSP", name: { hi: "काशीपुर", en: "Kashipur" } },
      { code: "USN-KTP", name: { hi: "खटीमा", en: "Khatima" } },
    ],
  },
  {
    code: "ALM",
    name: { hi: "अल्मोड़ा", en: "Almora" },
    region: "kumaon",
    terrain: "hill",
    dswOfficerName: "Mahesh Tiwari (Demo)",
    blocks: [
      { code: "ALM-HWL", name: { hi: "हवालबाग", en: "Hawalbagh" } },
      { code: "ALM-RNK", name: { hi: "रानीखेत (ताड़ीखेत)", en: "Tarikhet" } },
    ],
  },
  {
    code: "PRG",
    name: { hi: "पौड़ी गढ़वाल", en: "Pauri Garhwal" },
    region: "garhwal",
    terrain: "hill",
    dswOfficerName: "Deepak Kumar Negi (Demo)",
    blocks: [
      { code: "PRG-KOT", name: { hi: "कोटद्वार (दुगड्डा)", en: "Dugadda" } },
      { code: "PRG-PAU", name: { hi: "पौड़ी", en: "Pauri" } },
    ],
  },
  {
    code: "THG",
    name: { hi: "टिहरी गढ़वाल", en: "Tehri Garhwal" },
    region: "garhwal",
    terrain: "hill",
    dswOfficerName: "Anil Semwal (Demo)",
    blocks: [
      { code: "THG-CHN", name: { hi: "चम्बा", en: "Chamba" } },
      { code: "THG-JNK", name: { hi: "जौनपुर", en: "Jaunpur" } },
    ],
  },
  {
    code: "PTG",
    name: { hi: "पिथौरागढ़", en: "Pithoragarh" },
    region: "kumaon",
    terrain: "hill",
    dswOfficerName: "Neema Pandey (Demo)",
    blocks: [{ code: "PTG-BIN", name: { hi: "बिण", en: "Bin" } }],
  },
  {
    code: "CML",
    name: { hi: "चमोली", en: "Chamoli" },
    region: "garhwal",
    terrain: "hill",
    dswOfficerName: "Virendra Barthwal (Demo)",
    blocks: [{ code: "CML-DSH", name: { hi: "दशोली", en: "Dasholi" } }],
  },
  {
    code: "RDR",
    name: { hi: "रुद्रप्रयाग", en: "Rudraprayag" },
    region: "garhwal",
    terrain: "hill",
    dswOfficerName: "Geeta Gairola (Demo)",
    blocks: [{ code: "RDR-AUG", name: { hi: "अगस्त्यमुनि", en: "Agastyamuni" } }],
  },
  {
    code: "UTK",
    name: { hi: "उत्तरकाशी", en: "Uttarkashi" },
    region: "garhwal",
    terrain: "hill",
    dswOfficerName: "Suresh Panwar (Demo)",
    blocks: [{ code: "UTK-BHT", name: { hi: "भटवाड़ी", en: "Bhatwari" } }],
  },
  {
    code: "BGS",
    name: { hi: "बागेश्वर", en: "Bageshwar" },
    region: "kumaon",
    terrain: "hill",
    dswOfficerName: "Ramesh Arya (Demo)",
    blocks: [{ code: "BGS-KPK", name: { hi: "कपकोट", en: "Kapkot" } }],
  },
  {
    code: "CMP",
    name: { hi: "चम्पावत", en: "Champawat" },
    region: "kumaon",
    terrain: "hill",
    dswOfficerName: "Pooja Joshi (Demo)",
    blocks: [{ code: "CMP-LOH", name: { hi: "लोहाघाट", en: "Lohaghat" } }],
  },
];

export const MOCK_BANK_BRANCHES: BankBranch[] = [
  {
    code: "SBI-DDN-01",
    bankName: { hi: "भारतीय स्टेट बैंक (SBI)", en: "State Bank of India (SBI)" },
    branchName: { hi: "मुख्य शाखा, देहरादून (डेमो)", en: "Main Branch, Dehradun (Demo)" },
    ifsc: "SBIN0000001",
    districtCode: "DDN",
  },
  {
    code: "PNB-DDN-02",
    bankName: { hi: "पंजाब नेशनल बैंक (PNB)", en: "Punjab National Bank (PNB)" },
    branchName: { hi: "राजपुर रोड शाखा (डेमो)", en: "Rajpur Road Branch (Demo)" },
    ifsc: "PUNB0000002",
    districtCode: "DDN",
  },
  {
    code: "UGB-HDR-01",
    bankName: { hi: "उत्तराखण्ड ग्रामीण बैंक (UGB)", en: "Uttarakhand Gramin Bank (UGB)" },
    branchName: { hi: "बहादराबाद शाखा (डेमो)", en: "Bahadrabad Branch (Demo)" },
    ifsc: "SBIN0RRUK01",
    districtCode: "HDR",
  },
  {
    code: "BOB-NTL-01",
    bankName: { hi: "बैंक ऑफ बड़ौदा (BoB)", en: "Bank of Baroda (BoB)" },
    branchName: { hi: "हल्द्वानी मुख्य शाखा (डेमो)", en: "Haldwani Main Branch (Demo)" },
    ifsc: "BARB0HALDWX",
    districtCode: "NTL",
  },
  {
    code: "SBI-USN-01",
    bankName: { hi: "भारतीय स्टेट बैंक (SBI)", en: "State Bank of India (SBI)" },
    branchName: { hi: "रुद्रपुर शाखा (डेमो)", en: "Rudrapur Branch (Demo)" },
    ifsc: "SBIN0000045",
    districtCode: "USN",
  },
  {
    code: "UGB-ALM-01",
    bankName: { hi: "उत्तराखण्ड ग्रामीण बैंक (UGB)", en: "Uttarakhand Gramin Bank (UGB)" },
    branchName: { hi: "अल्मोड़ा माल रोड शाखा (डेमो)", en: "Almora Mall Road Branch (Demo)" },
    ifsc: "SBIN0RRUK09",
    districtCode: "ALM",
  },
];

export function getDistrictByCode(code: string | undefined): District | undefined {
  return MOCK_DISTRICTS.find((d) => d.code === code);
}

export function getBankByCode(code: string | undefined): BankBranch | undefined {
  return MOCK_BANK_BRANCHES.find((b) => b.code === code);
}
