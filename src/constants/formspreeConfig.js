// Formspree configuration for centralized form management
// All forms use the same endpoint with the form ID as the source

export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mnnzklky';

// Helper function to get the Formspree endpoint
export const getFormspreeEndpoint = () => {
  return FORMSPREE_ENDPOINT;
};

// Form field configuration
export const FORM_FIELDS = {
  // Standard fields for all forms
  standard: ["firstName", "lastName", "email", "mobile"],
  
  // Additional fields for specific forms (if needed in the future)
  "CourseHowToBuildAnAiPoweredPhoneBot": ["firstName", "lastName", "email", "mobile", "company"],
  "AWSLeadMagnet": ["firstName", "lastName", "email", "mobile", "company", "role"]
};

// Helper function to get fields for a specific form
export const getFormFields = (formId) => {
  return FORM_FIELDS[formId] || FORM_FIELDS.standard;
};
