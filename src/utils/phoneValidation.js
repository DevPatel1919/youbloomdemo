import { VALID_PHONE_NUMBER } from "./authConstants";

const KENYAN_PHONE_FORMAT = /^\+254\d{9}$/;

export function validatePhoneNumber(phoneNumber) {
  if (!phoneNumber || !phoneNumber.trim()) {
    return "Phone number is required.";
  }

  if (!KENYAN_PHONE_FORMAT.test(phoneNumber)) {
    return "Enter a valid Kenyan phone number in the format +254XXXXXXXXX.";
  }

  if (phoneNumber !== VALID_PHONE_NUMBER) {
    return "The phone number is not recognized.";
  }

  return "";
}
