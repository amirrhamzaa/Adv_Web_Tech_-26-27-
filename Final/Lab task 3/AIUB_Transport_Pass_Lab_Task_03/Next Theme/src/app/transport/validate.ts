export type TransportFormValues = {
  fullName: string;
  studentId: string;
  email: string;
  mobile: string;
  route: string;
  pickupSlot: string;
  months: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
};

export type TransportFormErrors = Partial<Record<keyof TransportFormValues, string>>;

export const initialFormValues: TransportFormValues = {
  fullName: "",
  studentId: "",
  email: "",
  mobile: "",
  route: "",
  pickupSlot: "",
  months: "",
  password: "",
  confirmPassword: "",
  terms: false,
};

export function validate(values: TransportFormValues): TransportFormErrors {
  const errors: TransportFormErrors = {};

  if (!/^[A-Za-z ]{3,}$/.test(values.fullName.trim())) {
    errors.fullName = "Enter your full name (letters only)";
  }

  if (!/^\d{2}-\d{5}-\d$/.test(values.studentId)) {
    errors.studentId = "ID must look like 23-51234-1";
  }

  if (!/^[^\s@]+@student\.aiub\.edu$/i.test(values.email.trim())) {
    errors.email = "Use your AIUB student email";
  }

  if (!/^01[3-9]\d{8}$/.test(values.mobile)) {
    errors.mobile = "Enter a valid BD mobile number";
  }

  const validRoutes = ["Uttara", "Mirpur", "Dhanmondi", "Banasree", "Mohammadpur"];
  if (!validRoutes.includes(values.route)) {
    errors.route = "Select a route";
  }

  const validSlots = ["7:00 AM", "8:30 AM", "10:00 AM"];
  if (!validSlots.includes(values.pickupSlot)) {
    errors.pickupSlot = "Choose a pickup slot";
  }

  const months = Number(values.months);
  if (!/^\d+$/.test(values.months) || months < 1 || months > 6) {
    errors.months = "Months must be 1 to 6";
  }

  if (values.password.length < 8 || !/[A-Z]/.test(values.password) || !/\d/.test(values.password)) {
    errors.password = "Weak password";
  }

  if (values.confirmPassword !== values.password || !values.confirmPassword) {
    errors.confirmPassword = "Passwords do not match";
  }

  if (!values.terms) {
    errors.terms = "You must accept the transport rules";
  }

  return errors;
}
