// =========================================================
// VALIDATION HELPERS
// =========================================================

export function validatePatientForm(form) {
  if (!form.firstName.trim() || !form.lastName.trim()) {
    return { valid: false, error: "Nom et prénom obligatoires." };
  }
  return { valid: true };
}

export function validateLoginForm(name, email, password) {
  if (!name.trim()) {
    return { valid: false, error: "Nom obligatoire." };
  }
  if (password.length < 3) {
    return { valid: false, error: "Mot de passe requis." };
  }
  return { valid: true };
}
