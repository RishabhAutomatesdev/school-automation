export interface ModulesConfig {
  auth: boolean;
  adminPanel: boolean;
  teacherPanel: boolean;
  studentPortal: boolean;
  attendance: boolean;
  fees: boolean;
  admission: boolean;
  whatsappAuto: boolean;
}

export const modulesConfig: ModulesConfig = {
  auth: true,
  adminPanel: true,
  teacherPanel: true,
  studentPortal: true,
  attendance: true,
  fees: true,
  admission: true,
  whatsappAuto: false, // Enable after plugging in Meta WhatsApp + Gemini API keys
};
