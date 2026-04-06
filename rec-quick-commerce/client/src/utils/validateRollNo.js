/** Roll number must be exactly 9 numeric digits (e.g. 211501092) */
export default function validateRollNo(rollNo) {
  return /^[0-9]{9}$/.test(String(rollNo || '').trim());
}
