// ===========================
// 🌍 TRADUCTIONS
// ===========================
const TRANSLATIONS = {
    fr: {
        nav_login: "Se connecter",
        nav_signup: "Créer un compte",
        nav_generator: "Générateur",
        nav_vaults: "Coffres",
        menu_logout: "Se déconnecter",
        menu_delete_account: "Supprimer mon compte",
        landing_badge: "GESTIONNAIRE DE MOTS DE PASSE",
        landing_title: "Votre sécurité numérique, simplifiée",
        landing_subtitle: "Générez, stockez et gérez tous vos mots de passe en toute sécurité dans votre coffre-fort personnel.",
        landing_cta_signup: "Créer mon compte gratuit",
        landing_cta_login: "J'ai déjà un compte",
        feature1_title: "Sécurité maximale",
        feature1_text: "Chiffrement local, vos données restent chez vous",
        feature2_title: "Générateur intégré",
        feature2_text: "Créez des mots de passe ultra-sécurisés",
        feature3_title: "Coffre-fort personnel",
        feature3_text: "Organisez tous vos mots de passe par site",
        badge: "GÉNÉRATEUR SÉCURISÉ",
        hero_title: "Nouveau mot de passe",
        hero_subtitle: "Générez et sauvegardez directement dans votre coffre-fort",
        site_info_label: "Pour quel site ou application ?",
        pwd_label: "Mot de passe généré",
        strength_label: "Niveau de sécurité",
        crack_time: "Temps de crack :",
        length_label: "Longueur",
        chars: "caractères",
        options_label: "Types de caractères",
        opt_upper: "Majuscules",
        opt_lower: "Minuscules",
        opt_numbers: "Chiffres",
        opt_symbols: "Symboles",
        opt_similar: "Exclure similaires",
        opt_ambiguous: "Exclure ambigus",
        generate_btn: "Régénérer",
        save_vault_btn: "Sauvegarder dans mon coffre",
        metric_entropy: "Entropie",
        metric_combinations: "Combinaisons",
        metric_possible: "possibles",
        metric_charset: "Caractères",
        metric_chars: "disponibles",
        vaults_badge: "MES COFFRES-FORTS",
        vaults_title: "Vos mots de passe",
        vaults_subtitle: "Tous vos mots de passe en sécurité",
        search_placeholder: "Rechercher un site...",
        new_vault: "Nouveau",
        empty_vaults_title: "Aucun mot de passe sauvegardé",
        empty_vaults_text: "Commencez par créer votre premier mot de passe",
        empty_vaults_btn: "Créer un mot de passe",
        login_title: "Se connecter",
        login_subtitle: "Bienvenue de retour !",
        login_submit: "Se connecter",
        login_no_account: "Pas de compte ?",
        login_switch: "Créer un compte",
        signup_title: "Créer un compte",
        signup_subtitle: "Rejoignez SecureVault en 30 secondes",
        signup_submit: "Créer mon compte",
        signup_has_account: "Déjà un compte ?",
        signup_switch: "Se connecter",
        form_email: "Email",
        form_password: "Mot de passe",
        form_name: "Nom d'utilisateur",
        form_confirm: "Confirmer le mot de passe",
        password_hint: "Minimum 8 caractères",
        vault_add_title: "Ajouter un mot de passe",
        vault_edit_title: "Modifier le mot de passe",
        vault_add_subtitle: "Sauvegardez vos identifiants en sécurité",
        vault_site: "Site / Application",
        vault_username: "Nom d'utilisateur / Email",
        vault_password_field: "Mot de passe",
        vault_url: "URL (optionnel)",
        vault_notes: "Notes (optionnel)",
        vault_save: "Sauvegarder",
        vault_edit: "Modifier",
        vault_delete: "Supprimer",
        confirm_title: "Confirmer la suppression ?",
        confirm_subtitle: "Cette action est irréversible.",
        confirm_cancel: "Annuler",
        confirm_delete: "Supprimer",
        delete_account_title: "Supprimer mon compte",
        delete_account_subtitle: "Cette action est définitive et supprimera toutes vos données.",
        delete_warning_intro: "Vous êtes sur le point de supprimer :",
        delete_warning_1: "Votre compte utilisateur",
        delete_warning_2: "mots de passe sauvegardés",
        delete_warning_3: "Toutes vos données personnelles",
        delete_warning_final: "Cette action ne peut pas être annulée.",
        delete_confirm_label: "Pour confirmer, tapez",
        delete_password_label: "Entrez votre mot de passe",
        delete_cancel: "Annuler",
        delete_submit: "Supprimer définitivement",
        footer_by: "Conçu par",
        strength_veryweak: "Très faible",
        strength_weak: "Faible",
        strength_medium: "Moyen",
        strength_strong: "Fort",
        strength_verystrong: "Excellent",
        toast_copied: "✅ Copié dans le presse-papier",
        toast_generated: "🎲 Nouveau mot de passe généré",
        toast_no_option: "⚠️ Sélectionnez au moins une option",
        toast_saved: "✅ Mot de passe sauvegardé !",
        toast_updated: "✅ Mot de passe modifié",
        toast_deleted: "🗑️ Mot de passe supprimé",
        toast_light: "☀️ Mode clair activé",
        toast_dark: "🌙 Mode sombre activé",
        toast_lang: "🌍 Langue changée",
        toast_login_success: "👋 Bienvenue de retour !",
        toast_signup_success: "🎉 Compte créé avec succès !",
        toast_logout: "👋 À bientôt !",
        toast_error_login: "❌ Email ou mot de passe incorrect",
        toast_error_email_exists: "❌ Cet email est déjà utilisé",
        toast_error_password_match: "❌ Les mots de passe ne correspondent pas",
        toast_error_password_short: "❌ Le mot de passe doit faire au moins 8 caractères",
        toast_error_required: "⚠️ Veuillez remplir tous les champs",
        toast_no_password: "⚠️ Générez d'abord un mot de passe",
        toast_no_site: "⚠️ Le nom du site est obligatoire",
        toast_no_username: "⚠️ Le nom d'utilisateur est obligatoire",
        toast_account_deleted: "😢 Compte supprimé. Au revoir...",
        toast_wrong_password: "❌ Mot de passe incorrect",
        toast_wrong_confirm: "❌ Vous devez taper SUPPRIMER exactement",
        crack_instant: "Instantané",
        crack_seconds: "secondes",
        crack_minutes: "minutes",
        crack_hours: "heures",
        crack_days: "jours",
        crack_years: "années",
        crack_billion: "milliards d'années",
        crack_trillion: "trillions d'années"
    },
    en: {
        nav_login: "Sign In",
        nav_signup: "Sign Up",
        nav_generator: "Generator",
        nav_vaults: "Vaults",
        menu_logout: "Sign Out",
        menu_delete_account: "Delete my account",
        landing_badge: "PASSWORD MANAGER",
        landing_title: "Your digital security, simplified",
        landing_subtitle: "Generate, store and manage all your passwords securely in your personal vault.",
        landing_cta_signup: "Create free account",
        landing_cta_login: "I already have an account",
        feature1_title: "Maximum security",
        feature1_text: "Local encryption, your data stays with you",
        feature2_title: "Built-in generator",
        feature2_text: "Create ultra-secure passwords",
        feature3_title: "Personal vault",
        feature3_text: "Organize all your passwords by site",
        badge: "SECURE GENERATOR",
        hero_title: "New password",
        hero_subtitle: "Generate and save directly to your vault",
        site_info_label: "For which site or application?",
        pwd_label: "Generated password",
        strength_label: "Security level",
        crack_time: "Time to crack:",
        length_label: "Length",
        chars: "characters",
        options_label: "Character types",
        opt_upper: "Uppercase",
        opt_lower: "Lowercase",
        opt_numbers: "Numbers",
        opt_symbols: "Symbols",
        opt_similar: "Exclude similar",
        opt_ambiguous: "Exclude ambiguous",
        generate_btn: "Regenerate",
        save_vault_btn: "Save to my vault",
        metric_entropy: "Entropy",
        metric_combinations: "Combinations",
        metric_possible: "possible",
        metric_charset: "Characters",
        metric_chars: "available",
        vaults_badge: "MY VAULTS",
        vaults_title: "Your passwords",
        vaults_subtitle: "All your passwords securely stored",
        search_placeholder: "Search a site...",
        new_vault: "New",
        empty_vaults_title: "No password saved",
        empty_vaults_text: "Start by creating your first password",
        empty_vaults_btn: "Create a password",
        login_title: "Sign In",
        login_subtitle: "Welcome back!",
        login_submit: "Sign In",
        login_no_account: "No account?",
        login_switch: "Sign Up",
        signup_title: "Create account",
        signup_subtitle: "Join SecureVault in 30 seconds",
        signup_submit: "Create my account",
        signup_has_account: "Already have an account?",
        signup_switch: "Sign In",
        form_email: "Email",
        form_password: "Password",
        form_name: "Username",
        form_confirm: "Confirm password",
        password_hint: "Minimum 8 characters",
        vault_add_title: "Add a password",
        vault_edit_title: "Edit password",
        vault_add_subtitle: "Save your credentials securely",
        vault_site: "Site / Application",
        vault_username: "Username / Email",
        vault_password_field: "Password",
        vault_url: "URL (optional)",
        vault_notes: "Notes (optional)",
        vault_save: "Save",
        vault_edit: "Edit",
        vault_delete: "Delete",
        confirm_title: "Confirm deletion?",
        confirm_subtitle: "This action is irreversible.",
        confirm_cancel: "Cancel",
        confirm_delete: "Delete",
        delete_account_title: "Delete my account",
        delete_account_subtitle: "This action is permanent and will delete all your data.",
        delete_warning_intro: "You are about to delete:",
        delete_warning_1: "Your user account",
        delete_warning_2: "saved passwords",
        delete_warning_3: "All your personal data",
        delete_warning_final: "This action cannot be undone.",
        delete_confirm_label: "To confirm, type",
        delete_password_label: "Enter your password",
        delete_cancel: "Cancel",
        delete_submit: "Delete permanently",
        footer_by: "Designed by",
        strength_veryweak: "Very weak",
        strength_weak: "Weak",
        strength_medium: "Medium",
        strength_strong: "Strong",
        strength_verystrong: "Excellent",
        toast_copied: "✅ Copied to clipboard",
        toast_generated: "🎲 New password generated",
        toast_no_option: "⚠️ Select at least one option",
        toast_saved: "✅ Password saved!",
        toast_updated: "✅ Password updated",
        toast_deleted: "🗑️ Password deleted",
        toast_light: "☀️ Light mode enabled",
        toast_dark: "🌙 Dark mode enabled",
        toast_lang: "🌍 Language changed",
        toast_login_success: "👋 Welcome back!",
        toast_signup_success: "🎉 Account created successfully!",
        toast_logout: "👋 See you soon!",
        toast_error_login: "❌ Invalid email or password",
        toast_error_email_exists: "❌ This email is already used",
        toast_error_password_match: "❌ Passwords don't match",
        toast_error_password_short: "❌ Password must be at least 8 characters",
        toast_error_required: "⚠️ Please fill all fields",
        toast_no_password: "⚠️ Generate a password first",
        toast_no_site: "⚠️ Site name is required",
        toast_no_username: "⚠️ Username is required",
        toast_account_deleted: "😢 Account deleted. Goodbye...",
        toast_wrong_password: "❌ Wrong password",
        toast_wrong_confirm: "❌ You must type DELETE exactly",
        crack_instant: "Instant",
        crack_seconds: "seconds",
        crack_minutes: "minutes",
        crack_hours: "hours",
        crack_days: "days",
        crack_years: "years",
        crack_billion: "billion years",
        crack_trillion: "trillion years"
    },
    es: {
        nav_login: "Iniciar sesión",
        nav_signup: "Crear cuenta",
        nav_generator: "Generador",
        nav_vaults: "Bóvedas",
        menu_logout: "Cerrar sesión",
        menu_delete_account: "Eliminar mi cuenta",
        landing_badge: "GESTOR DE CONTRASEÑAS",
        landing_title: "Tu seguridad digital, simplificada",
        landing_subtitle: "Genera, almacena y gestiona todas tus contraseñas de forma segura en tu bóveda personal.",
        landing_cta_signup: "Crear cuenta gratis",
        landing_cta_login: "Ya tengo una cuenta",
        feature1_title: "Seguridad máxima",
        feature1_text: "Cifrado local, tus datos se quedan contigo",
        feature2_title: "Generador integrado",
        feature2_text: "Crea contraseñas ultra-seguras",
        feature3_title: "Bóveda personal",
        feature3_text: "Organiza todas tus contraseñas por sitio",
        badge: "GENERADOR SEGURO",
        hero_title: "Nueva contraseña",
        hero_subtitle: "Genera y guarda directamente en tu bóveda",
        site_info_label: "¿Para qué sitio o aplicación?",
        pwd_label: "Contraseña generada",
        strength_label: "Nivel de seguridad",
        crack_time: "Tiempo de crack:",
        length_label: "Longitud",
        chars: "caracteres",
        options_label: "Tipos de caracteres",
        opt_upper: "Mayúsculas",
        opt_lower: "Minúsculas",
        opt_numbers: "Números",
        opt_symbols: "Símbolos",
        opt_similar: "Excluir similares",
        opt_ambiguous: "Excluir ambiguos",
        generate_btn: "Regenerar",
        save_vault_btn: "Guardar en mi bóveda",
        metric_entropy: "Entropía",
        metric_combinations: "Combinaciones",
        metric_possible: "posibles",
        metric_charset: "Caracteres",
        metric_chars: "disponibles",
        vaults_badge: "MIS BÓVEDAS",
        vaults_title: "Tus contraseñas",
        vaults_subtitle: "Todas tus contraseñas almacenadas",
        search_placeholder: "Buscar un sitio...",
        new_vault: "Nuevo",
        empty_vaults_title: "Ninguna contraseña guardada",
        empty_vaults_text: "Empieza creando tu primera contraseña",
        empty_vaults_btn: "Crear una contraseña",
        login_title: "Iniciar sesión",
        login_subtitle: "¡Bienvenido de nuevo!",
        login_submit: "Iniciar sesión",
        login_no_account: "¿Sin cuenta?",
        login_switch: "Crear cuenta",
        signup_title: "Crear cuenta",
        signup_subtitle: "Únete a SecureVault en 30 segundos",
        signup_submit: "Crear mi cuenta",
        signup_has_account: "¿Ya tienes cuenta?",
        signup_switch: "Iniciar sesión",
        form_email: "Email",
        form_password: "Contraseña",
        form_name: "Nombre de usuario",
        form_confirm: "Confirmar contraseña",
        password_hint: "Mínimo 8 caracteres",
        vault_add_title: "Añadir contraseña",
        vault_edit_title: "Editar contraseña",
        vault_add_subtitle: "Guarda tus credenciales de forma segura",
        vault_site: "Sitio / Aplicación",
        vault_username: "Usuario / Email",
        vault_password_field: "Contraseña",
        vault_url: "URL (opcional)",
        vault_notes: "Notas (opcional)",
        vault_save: "Guardar",
        vault_edit: "Editar",
        vault_delete: "Eliminar",
        confirm_title: "¿Confirmar eliminación?",
        confirm_subtitle: "Esta acción es irreversible.",
        confirm_cancel: "Cancelar",
        confirm_delete: "Eliminar",
        delete_account_title: "Eliminar mi cuenta",
        delete_account_subtitle: "Esta acción es permanente y eliminará todos tus datos.",
        delete_warning_intro: "Estás a punto de eliminar:",
        delete_warning_1: "Tu cuenta de usuario",
        delete_warning_2: "contraseñas guardadas",
        delete_warning_3: "Todos tus datos personales",
        delete_warning_final: "Esta acción no se puede deshacer.",
        delete_confirm_label: "Para confirmar, escribe",
        delete_password_label: "Ingresa tu contraseña",
        delete_cancel: "Cancelar",
        delete_submit: "Eliminar permanentemente",
        footer_by: "Diseñado por",
        strength_veryweak: "Muy débil",
        strength_weak: "Débil",
        strength_medium: "Medio",
        strength_strong: "Fuerte",
        strength_verystrong: "Excelente",
        toast_copied: "✅ Copiado al portapapeles",
        toast_generated: "🎲 Nueva contraseña generada",
        toast_no_option: "⚠️ Selecciona al menos una opción",
        toast_saved: "✅ ¡Contraseña guardada!",
        toast_updated: "✅ Contraseña actualizada",
        toast_deleted: "🗑️ Contraseña eliminada",
        toast_light: "☀️ Modo claro activado",
        toast_dark: "🌙 Modo oscuro activado",
        toast_lang: "🌍 Idioma cambiado",
        toast_login_success: "👋 ¡Bienvenido de nuevo!",
        toast_signup_success: "🎉 ¡Cuenta creada con éxito!",
        toast_logout: "👋 ¡Hasta pronto!",
        toast_error_login: "❌ Email o contraseña incorrectos",
        toast_error_email_exists: "❌ Este email ya está en uso",
        toast_error_password_match: "❌ Las contraseñas no coinciden",
        toast_error_password_short: "❌ La contraseña debe tener al menos 8 caracteres",
        toast_error_required: "⚠️ Por favor completa todos los campos",
        toast_no_password: "⚠️ Genera primero una contraseña",
        toast_no_site: "⚠️ El nombre del sitio es obligatorio",
        toast_no_username: "⚠️ El nombre de usuario es obligatorio",
        toast_account_deleted: "😢 Cuenta eliminada. Adiós...",
        toast_wrong_password: "❌ Contraseña incorrecta",
        toast_wrong_confirm: "❌ Debes escribir ELIMINAR exactamente",
        crack_instant: "Instantáneo",
        crack_seconds: "segundos",
        crack_minutes: "minutos",
        crack_hours: "horas",
        crack_days: "días",
        crack_years: "años",
        crack_billion: "mil millones de años",
        crack_trillion: "billones de años"
    }
};

// ===========================
// CONFIGURATION
// ===========================
const CHARSETS = {
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?/~`"
};

const SIMILAR_CHARS = "il1IoO0";
const AMBIGUOUS_CHARS = "{}[]()/\\'\"`~,;:.<>";

// ===========================
// ÉTAT
// ===========================
let currentUser = null;
let currentLang = localStorage.getItem("appLang") || "fr";
let currentPassword = "";
let editingVaultId = null;
let deleteTargetId = null;
let currentViewVault = null;

// ===========================
// UTILITAIRES
// ===========================
async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
}

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

function getDeleteKeyword() {
    const keywords = { fr: "SUPPRIMER", en: "DELETE", es: "ELIMINAR" };
    return keywords[currentLang] || "SUPPRIMER";
}

// ===========================
// UTILISATEURS
// ===========================
function getUsers() {
    return JSON.parse(localStorage.getItem("users") || "[]");
}

function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

async function registerUser(name, email, password) {
    const users = getUsers();
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        return { success: false, error: "email_exists" };
    }
    const hashedPassword = await hashPassword(password);
    const newUser = {
        id: generateId(),
        name: name.trim(),
        email: email.toLowerCase().trim(),
        password: hashedPassword,
        vaults: [],
        createdAt: new Date().toISOString()
    };
    users.push(newUser);
    saveUsers(users);
    return { success: true, user: newUser };
}

async function loginUser(email, password) {
    const users = getUsers();
    const hashedPassword = await hashPassword(password);
    const user = users.find(u =>
        u.email.toLowerCase() === email.toLowerCase() &&
        u.password === hashedPassword
    );
    if (!user) return { success: false };
    return { success: true, user: user };
}

function saveCurrentUser(user) {
    currentUser = user;
    localStorage.setItem("currentUser", JSON.stringify({ id: user.id, email: user.email }));
}

function loadCurrentUser() {
    const saved = localStorage.getItem("currentUser");
    if (!saved) return null;
    const { id } = JSON.parse(saved);
    const users = getUsers();
    return users.find(u => u.id === id) || null;
}

function logout() {
    currentUser = null;
    localStorage.removeItem("currentUser");
    showPage("landing");
    updateUIForAuth();
    showToast(TRANSLATIONS[currentLang].toast_logout);
}

async function deleteAccount(password) {
    if (!currentUser) return { success: false };
    const hashedPassword = await hashPassword(password);
    if (hashedPassword !== currentUser.password) {
        return { success: false, error: "wrong_password" };
    }
    const users = getUsers();
    const filteredUsers = users.filter(u => u.id !== currentUser.id);
    saveUsers(filteredUsers);
    currentUser = null;
    localStorage.removeItem("currentUser");
    return { success: true };
}

function updateUserData() {
    if (!currentUser) return;
    const users = getUsers();
    const index = users.findIndex(u => u.id === currentUser.id);
    if (index !== -1) {
        users[index] = currentUser;
        saveUsers(users);
    }
}

// ===========================
// VAULTS
// ===========================
function addVault(vaultData) {
    if (!currentUser) return;
    const vault = {
        id: generateId(),
        site: vaultData.site.trim(),
        username: vaultData.username.trim(),
        password: vaultData.password,
        url: vaultData.url ? vaultData.url.trim() : "",
        notes: vaultData.notes ? vaultData.notes.trim() : "",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    currentUser.vaults = currentUser.vaults || [];
    currentUser.vaults.unshift(vault);
    updateUserData();
    return vault;
}

function updateVault(id, vaultData) {
    if (!currentUser) return;
    const index = currentUser.vaults.findIndex(v => v.id === id);
    if (index === -1) return;
    currentUser.vaults[index] = {
        ...currentUser.vaults[index],
        site: vaultData.site.trim(),
        username: vaultData.username.trim(),
        password: vaultData.password,
        url: vaultData.url ? vaultData.url.trim() : "",
        notes: vaultData.notes ? vaultData.notes.trim() : "",
        updatedAt: new Date().toISOString()
    };
    updateUserData();
}

function deleteVault(id) {
    if (!currentUser) return;
    currentUser.vaults = currentUser.vaults.filter(v => v.id !== id);
    updateUserData();
}

// ===========================
// GÉNÉRATION
// ===========================
function generatePassword() {
    const length = parseInt(document.getElementById("length-slider").value);
    const useUpper = document.getElementById("uppercase").checked;
    const useLower = document.getElementById("lowercase").checked;
    const useNumbers = document.getElementById("numbers").checked;
    const useSymbols = document.getElementById("symbols").checked;
    const excludeSimilar = document.getElementById("exclude-similar").checked;
    const excludeAmbiguous = document.getElementById("exclude-ambiguous").checked;

    if (!useUpper && !useLower && !useNumbers && !useSymbols) {
        showToast(TRANSLATIONS[currentLang].toast_no_option);
        return;
    }

    let charset = "";
    if (useUpper) charset += CHARSETS.uppercase;
    if (useLower) charset += CHARSETS.lowercase;
    if (useNumbers) charset += CHARSETS.numbers;
    if (useSymbols) charset += CHARSETS.symbols;

    if (excludeSimilar) charset = charset.split("").filter(c => !SIMILAR_CHARS.includes(c)).join("");
    if (excludeAmbiguous) charset = charset.split("").filter(c => !AMBIGUOUS_CHARS.includes(c)).join("");

    let password = "";
    const cryptoArray = new Uint32Array(length);
    crypto.getRandomValues(cryptoArray);
    for (let i = 0; i < length; i++) {
        password += charset[cryptoArray[i] % charset.length];
    }

    if (useUpper && !/[A-Z]/.test(password)) password = replaceRandomChar(password, CHARSETS.uppercase, excludeSimilar, excludeAmbiguous);
    if (useLower && !/[a-z]/.test(password)) password = replaceRandomChar(password, CHARSETS.lowercase, excludeSimilar, excludeAmbiguous);
    if (useNumbers && !/[0-9]/.test(password)) password = replaceRandomChar(password, CHARSETS.numbers, excludeSimilar, excludeAmbiguous);
    if (useSymbols && !/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?\/~`]/.test(password)) password = replaceRandomChar(password, CHARSETS.symbols, excludeSimilar, excludeAmbiguous);

    currentPassword = password;
    document.getElementById("password-output").value = password;
    analyzePassword(password, charset.length);
}

function replaceRandomChar(password, chars, excludeSimilar, excludeAmbiguous) {
    let filteredChars = chars;
    if (excludeSimilar) filteredChars = filteredChars.split("").filter(c => !SIMILAR_CHARS.includes(c)).join("");
    if (excludeAmbiguous) filteredChars = filteredChars.split("").filter(c => !AMBIGUOUS_CHARS.includes(c)).join("");
    if (filteredChars.length === 0) return password;
    const randomIndex = Math.floor(Math.random() * password.length);
    const randomChar = filteredChars[Math.floor(Math.random() * filteredChars.length)];
    return password.substring(0, randomIndex) + randomChar + password.substring(randomIndex + 1);
}

// ===========================
// ANALYSE
// ===========================
function analyzePassword(password, charsetSize) {
    const length = password.length;
    const entropy = Math.floor(length * Math.log2(charsetSize));
    const combinations = Math.pow(charsetSize, length);

    let level = 1;
    let strengthClass = "veryweak";
    let strengthLabel = TRANSLATIONS[currentLang].strength_veryweak;

    if (entropy >= 128) { level = 5; strengthClass = "verystrong"; strengthLabel = TRANSLATIONS[currentLang].strength_verystrong; }
    else if (entropy >= 80) { level = 4; strengthClass = "strong"; strengthLabel = TRANSLATIONS[currentLang].strength_strong; }
    else if (entropy >= 60) { level = 3; strengthClass = "medium"; strengthLabel = TRANSLATIONS[currentLang].strength_medium; }
    else if (entropy >= 40) { level = 2; strengthClass = "weak"; strengthLabel = TRANSLATIONS[currentLang].strength_weak; }

    const strengthText = document.getElementById("strength-text");
    strengthText.textContent = strengthLabel;
    strengthText.className = `strength-badge ${strengthClass}`;

    document.querySelectorAll(".strength-bar").forEach((bar, i) => {
        if (i < level) bar.classList.add("active");
        else bar.classList.remove("active");
    });

    const secondsToCrack = combinations / 2 / 1e9;
    document.getElementById("crack-time").textContent = formatCrackTime(secondsToCrack);
    document.getElementById("entropy-value").textContent = entropy;
    document.getElementById("combinations-value").textContent = formatBigNumber(combinations);
    document.getElementById("charset-value").textContent = charsetSize;
}

function formatCrackTime(seconds) {
    const t = TRANSLATIONS[currentLang];
    if (seconds < 1) return t.crack_instant;
    if (seconds < 60) return `${Math.floor(seconds)} ${t.crack_seconds}`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)} ${t.crack_minutes}`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} ${t.crack_hours}`;
    if (seconds < 31536000) return `${Math.floor(seconds / 86400)} ${t.crack_days}`;
    const years = seconds / 31536000;
    if (years < 1e9) return `${formatBigNumber(Math.floor(years))} ${t.crack_years}`;
    if (years < 1e12) return `${(years / 1e9).toFixed(1)} ${t.crack_billion}`;
    return `${(years / 1e12).toFixed(1)} ${t.crack_trillion}`;
}

function formatBigNumber(num) {
    if (num < 1000) return num.toString();
    if (num < 1e6) return (num / 1000).toFixed(1) + "K";
    if (num < 1e9) return (num / 1e6).toFixed(1) + "M";
    if (num < 1e12) return (num / 1e9).toFixed(1) + "B";
    if (num < 1e15) return (num / 1e12).toFixed(1) + "T";
    return num.toExponential(2);
}

function getCurrentCharsetSize() {
    let size = 0;
    if (document.getElementById("uppercase").checked) size += 26;
    if (document.getElementById("lowercase").checked) size += 26;
    if (document.getElementById("numbers").checked) size += 10;
    if (document.getElementById("symbols").checked) size += 30;
    return size;
}

// ===========================
// PAGES & UI
// ===========================
function showPage(pageName) {
    document.querySelectorAll(".page").forEach(p => p.style.display = "none");
    const page = document.getElementById(`${pageName}-page`);
    if (page) page.style.display = "block";
}

function updateUIForAuth() {
    const authButtons = document.getElementById("auth-buttons");
    const userMenu = document.getElementById("user-menu");

    if (currentUser) {
        authButtons.style.display = "none";
        userMenu.style.display = "flex";
        const initial = currentUser.name.charAt(0).toUpperCase();
        document.getElementById("user-avatar").textContent = initial;
        document.getElementById("user-name").textContent = currentUser.name;
        document.getElementById("dropdown-name").textContent = currentUser.name;
        document.getElementById("dropdown-email").textContent = currentUser.email;
        showPage("generator");
        generatePassword();
    } else {
        authButtons.style.display = "flex";
        userMenu.style.display = "none";
        showPage("landing");
    }
}

// ===========================
// MODALS
// ===========================
function openModal(modalId) {
    closeAllModals();
    document.getElementById(modalId).classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeAllModals() {
    document.querySelectorAll(".modal").forEach(m => m.classList.remove("open"));
    document.body.style.overflow = "";
}

function openVaultModal(vault = null) {
    editingVaultId = vault ? vault.id : null;
    const title = document.getElementById("vault-modal-title");

    if (vault) {
        title.textContent = TRANSLATIONS[currentLang].vault_edit_title;
        document.getElementById("vault-id").value = vault.id;
        document.getElementById("vault-site").value = vault.site;
        document.getElementById("vault-username").value = vault.username;
        document.getElementById("vault-password").value = vault.password;
        document.getElementById("vault-url").value = vault.url || "";
        document.getElementById("vault-notes").value = vault.notes || "";
    } else {
        title.textContent = TRANSLATIONS[currentLang].vault_add_title;
        document.getElementById("vault-form").reset();
        document.getElementById("vault-id").value = "";
        const genSite = document.getElementById("gen-site")?.value;
        const genUsername = document.getElementById("gen-username")?.value;
        if (genSite) document.getElementById("vault-site").value = genSite;
        if (genUsername) document.getElementById("vault-username").value = genUsername;
        if (currentPassword) document.getElementById("vault-password").value = currentPassword;
    }
    openModal("vault-modal");
}

function openViewVaultModal(vault) {
    currentViewVault = vault;
    document.getElementById("view-vault-icon").textContent = vault.site.charAt(0).toUpperCase();
    document.getElementById("view-vault-title").textContent = vault.site;
    document.getElementById("view-vault-subtitle").textContent = vault.username;
    document.getElementById("view-vault-user").textContent = vault.username;
    const passwordSpan = document.getElementById("view-vault-password");
    passwordSpan.textContent = "••••••••";
    passwordSpan.dataset.actual = vault.password;
    passwordSpan.classList.add("password-hidden");

    const urlField = document.getElementById("view-vault-url-field");
    if (vault.url) {
        urlField.style.display = "flex";
        const urlLink = document.getElementById("view-vault-url");
        urlLink.textContent = vault.url;
        urlLink.href = vault.url;
    } else {
        urlField.style.display = "none";
    }

    const notesField = document.getElementById("view-vault-notes-field");
    if (vault.notes) {
        notesField.style.display = "flex";
        document.getElementById("view-vault-notes").textContent = vault.notes;
    } else {
        notesField.style.display = "none";
    }
    openModal("view-vault-modal");
}

function openDeleteAccountModal() {
    if (!currentUser) return;
    const vaultsCount = (currentUser.vaults || []).length;
    document.getElementById("delete-vaults-count").textContent = vaultsCount;
    const keyword = getDeleteKeyword();
    document.querySelector(".delete-keyword").textContent = keyword;
    document.getElementById("delete-confirm-text").placeholder = keyword;
    document.getElementById("delete-account-form").reset();
    document.getElementById("delete-confirm-text").classList.remove("valid", "invalid");
    openModal("delete-account-modal");
}

// ===========================
// RENDU VAULTS
// ===========================
function renderVaults(filter = "") {
    const grid = document.getElementById("vaults-grid");
    if (!currentUser || !currentUser.vaults || currentUser.vaults.length === 0) {
        grid.innerHTML = `
            <div class="empty-vaults">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="11" width="18" height="11" rx="2" stroke="currentColor" stroke-width="1"/>
                    <path d="M7 11V7C7 4.24 9.24 2 12 2C14.76 2 17 4.24 17 7V11" stroke="currentColor" stroke-width="1"/>
                </svg>
                <h3>${TRANSLATIONS[currentLang].empty_vaults_title}</h3>
                <p>${TRANSLATIONS[currentLang].empty_vaults_text}</p>
                <button class="btn-primary" id="empty-add-btn-2">${TRANSLATIONS[currentLang].empty_vaults_btn}</button>
            </div>
        `;
        document.getElementById("empty-add-btn-2")?.addEventListener("click", () => {
            showPage("generator");
            document.getElementById("gen-site")?.focus();
        });
        return;
    }

    let vaults = currentUser.vaults;
    if (filter) {
        const searchLower = filter.toLowerCase();
        vaults = vaults.filter(v =>
            v.site.toLowerCase().includes(searchLower) ||
            v.username.toLowerCase().includes(searchLower)
        );
    }

    if (vaults.length === 0) {
        grid.innerHTML = `<div class="empty-vaults"><p>Aucun résultat</p></div>`;
        return;
    }

    grid.innerHTML = vaults.map(vault => `
        <div class="vault-card" data-vault-id="${vault.id}">
            <div class="vault-icon">${vault.site.charAt(0).toUpperCase()}</div>
            <div class="vault-info">
                <div class="vault-name">${escapeHtml(vault.site)}</div>
                <div class="vault-username">${escapeHtml(vault.username)}</div>
            </div>
        </div>
    `).join("");

    document.querySelectorAll(".vault-card").forEach(card => {
        card.addEventListener("click", () => {
            const id = card.dataset.vaultId;
            const vault = currentUser.vaults.find(v => v.id === id);
            if (vault) openViewVaultModal(vault);
        });
    });
}

// ===========================
// TOAST
// ===========================
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3000);
}

// ===========================
// TRADUCTION
// ===========================
function translate(lang) {
    currentLang = lang;
    localStorage.setItem("appLang", lang);
    document.documentElement.lang = lang;
    const t = TRANSLATIONS[lang];

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (t[key]) el.textContent = t[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (t[key]) el.placeholder = t[key];
    });

    const flags = { fr: "FR", en: "EN", es: "ES" };
    document.getElementById("lang-current").textContent = flags[lang];
    document.title = `SecureVault | Password Manager`;

    if (currentPassword) analyzePassword(currentPassword, getCurrentCharsetSize());
    if (currentUser) renderVaults(document.getElementById("search-vaults")?.value || "");
}

// ===========================
// ÉVÉNEMENTS
// ===========================
document.addEventListener("DOMContentLoaded", () => {
    // AUTH
    document.getElementById("login-btn").addEventListener("click", () => openModal("login-modal"));
    document.getElementById("signup-btn").addEventListener("click", () => openModal("signup-modal"));
    document.getElementById("cta-login")?.addEventListener("click", () => openModal("login-modal"));
    document.getElementById("cta-signup")?.addEventListener("click", () => openModal("signup-modal"));

    document.getElementById("switch-to-signup").addEventListener("click", (e) => {
        e.preventDefault();
        openModal("signup-modal");
    });

    document.getElementById("switch-to-login").addEventListener("click", (e) => {
        e.preventDefault();
        openModal("login-modal");
    });

    document.getElementById("login-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = document.getElementById("login-email").value;
        const password = document.getElementById("login-password").value;
        const result = await loginUser(email, password);
        if (result.success) {
            saveCurrentUser(result.user);
            closeAllModals();
            document.getElementById("login-form").reset();
            updateUIForAuth();
            showToast(TRANSLATIONS[currentLang].toast_login_success);
        } else {
            showToast(TRANSLATIONS[currentLang].toast_error_login);
        }
    });

    document.getElementById("signup-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const name = document.getElementById("signup-name").value;
        const email = document.getElementById("signup-email").value;
        const password = document.getElementById("signup-password").value;
        const confirm = document.getElementById("signup-confirm").value;

        if (password.length < 8) {
            showToast(TRANSLATIONS[currentLang].toast_error_password_short);
            return;
        }
        if (password !== confirm) {
            showToast(TRANSLATIONS[currentLang].toast_error_password_match);
            return;
        }

        const result = await registerUser(name, email, password);
        if (result.success) {
            saveCurrentUser(result.user);
            closeAllModals();
            document.getElementById("signup-form").reset();
            updateUIForAuth();
            showToast(TRANSLATIONS[currentLang].toast_signup_success);
        } else {
            showToast(TRANSLATIONS[currentLang].toast_error_email_exists);
        }
    });

    document.getElementById("logout-btn").addEventListener("click", logout);

    // DELETE ACCOUNT
    document.getElementById("delete-account-btn").addEventListener("click", () => {
        document.getElementById("user-dropdown").classList.remove("open");
        openDeleteAccountModal();
    });

    document.getElementById("delete-confirm-text").addEventListener("input", (e) => {
        const value = e.target.value.trim().toUpperCase();
        const keyword = getDeleteKeyword();
        if (value === keyword) {
            e.target.classList.add("valid");
            e.target.classList.remove("invalid");
        } else if (value.length > 0) {
            e.target.classList.remove("valid");
            e.target.classList.add("invalid");
        } else {
            e.target.classList.remove("valid", "invalid");
        }
    });

    document.getElementById("delete-account-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const confirmText = document.getElementById("delete-confirm-text").value.trim().toUpperCase();
        const password = document.getElementById("delete-password").value;
        const keyword = getDeleteKeyword();

        if (confirmText !== keyword) {
            showToast(TRANSLATIONS[currentLang].toast_wrong_confirm);
            document.getElementById("delete-confirm-text").focus();
            return;
        }

        if (!password) {
            showToast(TRANSLATIONS[currentLang].toast_error_required);
            document.getElementById("delete-password").focus();
            return;
        }

        const result = await deleteAccount(password);
        if (result.success) {
            closeAllModals();
            showPage("landing");
            updateUIForAuth();
            showToast(TRANSLATIONS[currentLang].toast_account_deleted);
        } else {
            showToast(TRANSLATIONS[currentLang].toast_wrong_password);
            document.getElementById("delete-password").focus();
            document.getElementById("delete-password").value = "";
        }
    });

    // USER DROPDOWN
    document.getElementById("user-btn")?.addEventListener("click", (e) => {
        e.stopPropagation();
        document.getElementById("user-dropdown").classList.toggle("open");
    });

    // NAV
    document.getElementById("nav-generator").addEventListener("click", () => {
        showPage("generator");
        generatePassword();
    });

    document.getElementById("nav-vaults").addEventListener("click", () => {
        showPage("vaults");
        renderVaults();
    });

    document.getElementById("logo-link").addEventListener("click", (e) => {
        e.preventDefault();
        if (currentUser) showPage("generator");
        else showPage("landing");
    });

    // MODAL CLOSE
    document.querySelectorAll("[data-close-modal]").forEach(btn => {
        btn.addEventListener("click", closeAllModals);
    });

    document.querySelectorAll(".modal-overlay").forEach(overlay => {
        overlay.addEventListener("click", closeAllModals);
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeAllModals();
    });

    // TOGGLE PASSWORD
    document.querySelectorAll(".toggle-password").forEach(btn => {
        btn.addEventListener("click", () => {
            const input = btn.previousElementSibling;
            input.type = input.type === "password" ? "text" : "password";
        });
    });

    // GENERATOR
    document.getElementById("generate-btn").addEventListener("click", () => {
        generatePassword();
        showToast(TRANSLATIONS[currentLang].toast_generated);
    });

    document.getElementById("length-slider").addEventListener("input", (e) => {
        document.getElementById("length-display").textContent = e.target.value;
        generatePassword();
    });

    document.querySelectorAll("input[type='checkbox']").forEach(cb => {
        cb.addEventListener("change", generatePassword);
    });

    document.getElementById("copy-btn").addEventListener("click", () => {
        if (!currentPassword) {
            showToast(TRANSLATIONS[currentLang].toast_no_password);
            return;
        }
        navigator.clipboard.writeText(currentPassword);
        showToast(TRANSLATIONS[currentLang].toast_copied);
    });

    document.getElementById("password-output").addEventListener("click", () => {
        if (currentPassword) {
            navigator.clipboard.writeText(currentPassword);
            showToast(TRANSLATIONS[currentLang].toast_copied);
        }
    });

    // SAVE VAULT
    document.getElementById("save-vault-btn").addEventListener("click", () => {
        const genSite = document.getElementById("gen-site");
        const genUsername = document.getElementById("gen-username");

        if (!currentPassword) {
            showToast(TRANSLATIONS[currentLang].toast_no_password);
            return;
        }

        if (!genSite.value.trim()) {
            genSite.classList.add("error");
            genSite.focus();
            showToast(TRANSLATIONS[currentLang].toast_no_site);
            setTimeout(() => genSite.classList.remove("error"), 3000);
            return;
        }

        if (!genUsername.value.trim()) {
            genUsername.classList.add("error");
            genUsername.focus();
            showToast(TRANSLATIONS[currentLang].toast_no_username);
            setTimeout(() => genUsername.classList.remove("error"), 3000);
            return;
        }

        openVaultModal();
    });

    // Enlever error on input
    document.getElementById("gen-site")?.addEventListener("input", function() {
        this.classList.remove("error");
    });
    document.getElementById("gen-username")?.addEventListener("input", function() {
        this.classList.remove("error");
    });

    // VAULTS
    document.getElementById("new-vault-btn").addEventListener("click", () => openVaultModal());

    document.getElementById("empty-add-btn").addEventListener("click", () => {
        showPage("generator");
        document.getElementById("gen-site")?.focus();
    });

    document.getElementById("search-vaults").addEventListener("input", (e) => {
        renderVaults(e.target.value);
    });

    document.getElementById("vault-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const vaultData = {
            site: document.getElementById("vault-site").value,
            username: document.getElementById("vault-username").value,
            password: document.getElementById("vault-password").value,
            url: document.getElementById("vault-url").value,
            notes: document.getElementById("vault-notes").value
        };

        if (editingVaultId) {
            updateVault(editingVaultId, vaultData);
            showToast(TRANSLATIONS[currentLang].toast_updated);
        } else {
            addVault(vaultData);
            showToast(TRANSLATIONS[currentLang].toast_saved);
            document.getElementById("gen-site").value = "";
            document.getElementById("gen-username").value = "";
        }

        closeAllModals();
        renderVaults();

        if (!editingVaultId) {
            setTimeout(() => showPage("vaults"), 500);
        }
    });

    // VIEW PASSWORD
    document.getElementById("toggle-view-password").addEventListener("click", () => {
        const passwordSpan = document.getElementById("view-vault-password");
        const isHidden = passwordSpan.classList.contains("password-hidden");
        if (isHidden) {
            passwordSpan.textContent = passwordSpan.dataset.actual;
            passwordSpan.classList.remove("password-hidden");
        } else {
            passwordSpan.textContent = "••••••••";
            passwordSpan.classList.add("password-hidden");
        }
    });

    // COPY MINI
    document.querySelectorAll(".copy-mini").forEach(btn => {
        btn.addEventListener("click", () => {
            const targetId = btn.dataset.copyTarget;
            const target = document.getElementById(targetId);
            let text = target.textContent;
            if (targetId === "view-vault-password" && target.classList.contains("password-hidden")) {
                text = target.dataset.actual;
            }
            navigator.clipboard.writeText(text);
            showToast(TRANSLATIONS[currentLang].toast_copied);
        });
    });

    // EDIT / DELETE VAULT
    document.getElementById("edit-vault-btn").addEventListener("click", () => {
        if (currentViewVault) openVaultModal(currentViewVault);
    });

    document.getElementById("delete-vault-btn").addEventListener("click", () => {
        if (currentViewVault) {
            deleteTargetId = currentViewVault.id;
            openModal("confirm-modal");
        }
    });

    document.getElementById("confirm-delete-btn").addEventListener("click", () => {
        if (deleteTargetId) {
            deleteVault(deleteTargetId);
            showToast(TRANSLATIONS[currentLang].toast_deleted);
            deleteTargetId = null;
            currentViewVault = null;
            closeAllModals();
            renderVaults();
        }
    });

    // THEME
    const themeToggle = document.getElementById("theme-toggle");
    const savedTheme = localStorage.getItem("appTheme");
    if (savedTheme === "dark") document.body.classList.add("dark-mode");

    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        const isDark = document.body.classList.contains("dark-mode");
        localStorage.setItem("appTheme", isDark ? "dark" : "light");
        showToast(isDark ? TRANSLATIONS[currentLang].toast_dark : TRANSLATIONS[currentLang].toast_light);
    });

    // LANGUAGE
    const langBtn = document.getElementById("lang-btn");
    const langDropdown = document.getElementById("lang-dropdown");

    langBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        langDropdown.classList.toggle("open");
    });

    document.querySelectorAll(".lang-option").forEach(btn => {
        btn.addEventListener("click", () => {
            const lang = btn.getAttribute("data-lang");
            translate(lang);
            langDropdown.classList.remove("open");
            showToast(TRANSLATIONS[lang].toast_lang);
        });
    });

    document.addEventListener("click", (e) => {
        if (!langBtn.contains(e.target)) langDropdown.classList.remove("open");
        const userBtn = document.getElementById("user-btn");
        const userDropdown = document.getElementById("user-dropdown");
        if (userBtn && !userBtn.contains(e.target)) userDropdown.classList.remove("open");
    });

    // PORTFOLIO LINK
    document.getElementById("portfolio-link").href = CONFIG.portfolio;

    // INIT
    translate(currentLang);
    const savedUser = loadCurrentUser();
    if (savedUser) {
        currentUser = savedUser;
        updateUIForAuth();
    } else {
        showPage("landing");
    }
});