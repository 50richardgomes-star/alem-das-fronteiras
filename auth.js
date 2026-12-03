
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  onAuthStateChanged,
  signOut,
  GoogleAuthProvider,
  signInWithPopup
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
  getFirestore,
  doc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

import { firebaseConfig } from "./firebase-config.js";

const $ = (id) => document.getElementById(id);

const panel = $("authPanel");
const dashboard = $("accountDashboard");
const loginForm = $("loginForm");
const registerForm = $("registerForm");
const feedback = $("authFeedback");
const forms = $("authForms");
const signedInBar = $("signedInBar");
const logoutButton = $("logoutButton");
const googleLoginButton = $("googleLoginButton");
const accountBtn = $("accountBtn");

let auth = null;
let db = null;

const configured = Object.values(firebaseConfig).every(
  v => typeof v === "string" && v.trim() && !v.includes("COLE_AQUI")
);

const googleProvider = new GoogleAuthProvider();

// BOTÃO SAIR DENTRO DO CARTÃO DO PERFIL
const profileLogoutButton = document.createElement("button");

profileLogoutButton.id = "profileLogoutButton";
profileLogoutButton.type = "button";
profileLogoutButton.textContent = "Sair da conta";
profileLogoutButton.className = "outline darkOutline";
profileLogoutButton.hidden = true;

const accountIdentity = document.querySelector(".accountIdentity");
const identityInfo = accountIdentity?.querySelector("div:last-child");

if (identityInfo) {
  identityInfo.appendChild(profileLogoutButton);
}

function message(text, isError = false) {
  feedback.textContent = text;
  feedback.classList.toggle("error", isError);
}

function showMode(mode) {
  const registering = mode === "register";

  loginForm.classList.toggle("hidden", registering);
  registerForm.classList.toggle("hidden", !registering);

  $("authTitle").textContent = registering
    ? "Crie sua conta"
    : "Entre na sua conta";

  $("authDescription").textContent = registering
    ? "Cadastre seu nome, Gmail e uma senha para acessar seu espaço."
    : "Acesse seus dados e seu espaço de viagens.";

  message(
    configured
      ? ""
      : "Para ativar o cadastro, configure o Firebase."
  );
}

$("showRegister").addEventListener("click", () => showMode("register"));
$("showLogin").addEventListener("click", () => showMode("login"));

function friendlyError(error) {
  const code = error?.code || "";

  const messages = {
    "auth/email-already-in-use": "Este Gmail já possui cadastro. Faça login.",
    "auth/invalid-email": "Digite um endereço de e-mail válido.",
    "auth/weak-password": "A senha precisa ter pelo menos 6 caracteres.",
    "auth/invalid-credential": "Gmail ou senha incorretos.",
    "auth/user-not-found": "Não encontramos uma conta com esse Gmail.",
    "auth/wrong-password": "Senha incorreta.",
    "auth/too-many-requests": "Muitas tentativas. Aguarde um pouco.",
    "auth/network-request-failed": "Falha de conexão. Verifique sua internet.",
    "auth/popup-closed-by-user": "A janela do Google foi fechada antes de concluir o login.",
    "auth/popup-blocked": "O navegador bloqueou a janela do Google. Permita pop-ups.",
    "auth/unauthorized-domain": "Este domínio não está autorizado no Firebase."
  };

  return messages[code] ||
    "Não foi possível concluir. Confira os dados e tente novamente.";
}

function validGmail(value) {
  return /^[^\s@]+@gmail\.com$/i.test(value.trim());
}

function setBusy(form, busy) {
  const button = form.querySelector('button[type="submit"]');

  button.disabled = busy;

  button.textContent = busy
    ? "Aguarde..."
    : form.id === "loginForm"
      ? "Entrar na minha conta"
      : "Criar minha conta";
}

// ATUALIZAR PERFIL NO CABEÇALHO
function updateHeaderProfile(user) {
  if (!accountBtn) return;

  accountBtn.classList.toggle("profileLoggedIn", !!user);
  accountBtn.replaceChildren();

  if (!user) {
    accountBtn.textContent = "Minha conta";
    accountBtn.setAttribute("aria-label", "Minha conta");
    return;
  }

  const name =
    user.displayName ||
    user.email?.split("@")[0] ||
    "Viajante";

  if (user.photoURL) {
    const photo = document.createElement("img");

    photo.src = user.photoURL;
    photo.alt = "Foto de perfil";
    photo.className = "headerProfilePhoto";

    accountBtn.appendChild(photo);
  } else {
    const avatar = document.createElement("span");

    avatar.className = "headerProfileInitial";
    avatar.textContent = name.charAt(0).toUpperCase();

    accountBtn.appendChild(avatar);
  }

  const label = document.createElement("span");

  label.className = "headerProfileName";
  label.textContent = name;

  accountBtn.appendChild(label);

  accountBtn.setAttribute("aria-label", `Conta de ${name}`);
  accountBtn.title = `Conta de ${name}`;
}

// ESTILIZAÇÃO
const profileStyle = document.createElement("style");

profileStyle.textContent = `
  #accountBtn.profileLoggedIn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    padding: 6px 14px 6px 7px;
    border-radius: 30px;
    max-width: 220px;
  }

  .headerProfilePhoto,
  .headerProfileInitial {
    width: 38px;
    height: 38px;
    min-width: 38px;
    border-radius: 50%;
    object-fit: cover;
  }

  .headerProfileInitial {
    display: flex;
    align-items: center;
    justify-content: center;
    background: #ed7628;
    color: white;
    font-weight: 800;
    font-size: 17px;
  }

  .headerProfileName {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    max-width: 145px;
    font-weight: 700;
  }

  .accountMiniAvatar img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
  }

  #profileLogoutButton {
    display: block;
    margin-top: 10px;
    padding: 7px 15px;
    border-radius: 20px;
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
  }

  #profileLogoutButton:hover {
    background: #ed7628;
    color: white;
  }

  #profileLogoutButton[hidden] {
    display: none !important;
  }
`;

document.head.appendChild(profileStyle);

// LOGIN COM GMAIL E SENHA
loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!configured || !auth) {
    return message("O Firebase ainda não está configurado.", true);
  }

  const email = $("loginEmail").value.trim().toLowerCase();
  const password = $("loginPassword").value;

  if (!validGmail(email)) {
    return message("Use um endereço terminado em @gmail.com.", true);
  }

  setBusy(loginForm, true);

  try {
    await signInWithEmailAndPassword(auth, email, password);
    loginForm.reset();
    message("Login realizado com sucesso!");
  } catch (error) {
    message(friendlyError(error), true);
  } finally {
    setBusy(loginForm, false);
  }
});

// CADASTRO COM GMAIL E SENHA
registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!configured || !auth || !db) {
    return message("O Firebase ainda não está configurado.", true);
  }

  const name = $("registerName").value.trim().slice(0, 60);
  const email = $("registerEmail").value.trim().toLowerCase();
  const password = $("registerPassword").value;

  if (name.length < 2) {
    return message("Digite seu nome (pelo menos 2 caracteres).", true);
  }

  if (!validGmail(email)) {
    return message("Use um endereço terminado em @gmail.com.", true);
  }

  if (password.length < 6) {
    return message("A senha precisa ter pelo menos 6 caracteres.", true);
  }

  setBusy(registerForm, true);

  try {
    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    await updateProfile(credential.user, {
      displayName: name
    });

    await setDoc(doc(db, "users", credential.user.uid), {
      uid: credential.user.uid,
      name,
      email,
      createdAt: serverTimestamp()
    });

    registerForm.reset();
    message("Cadastro concluído! Sua conta foi criada.");
  } catch (error) {
    message(friendlyError(error), true);
  } finally {
    setBusy(registerForm, false);
  }
});

// LOGIN COM GOOGLE
if (googleLoginButton) {
  googleLoginButton.addEventListener("click", async () => {
    if (!configured || !auth || !db) {
      return message("O Firebase ainda não está configurado.", true);
    }

    googleLoginButton.disabled = true;
    googleLoginButton.textContent = "Conectando ao Google...";

    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      await setDoc(
        doc(db, "users", user.uid),
        {
          uid: user.uid,
          name: user.displayName || "Viajante",
          email: user.email,
          photoURL: user.photoURL || "",
          provider: "google",
          lastLoginAt: serverTimestamp()
        },
        { merge: true }
      );

      message("Login com Google realizado com sucesso!");
    } catch (error) {
      console.error("Erro no login com Google:", error);
      message(friendlyError(error), true);
    } finally {
      googleLoginButton.disabled = false;
      googleLoginButton.textContent = "Continuar com Google";
    }
  });
}

// FUNÇÃO PARA SAIR DA CONTA
async function logoutUser() {
  if (!auth) return;

  try {
    await signOut(auth);
    message("Você saiu da sua conta.");
    showMode("login");
  } catch (error) {
    message("Não foi possível sair. Tente novamente.", true);
  }
}

// BOTÃO SAIR ABAIXO DE OLÁ, VIAJANTE
profileLogoutButton.addEventListener("click", logoutUser);

// COMPATIBILIDADE COM O BOTÃO ANTIGO
if (logoutButton) {
  logoutButton.addEventListener("click", logoutUser);
}

// INICIALIZAÇÃO DO FIREBASE
if (!configured) {
  message(
    "O formulário está pronto, mas precisa dos dados do seu projeto Firebase."
  );

  loginForm.querySelector('button[type="submit"]').disabled = true;
  registerForm.querySelector('button[type="submit"]').disabled = true;

  if (googleLoginButton) {
    googleLoginButton.disabled = true;
  }

} else {
  try {
    const app = initializeApp(firebaseConfig);

    auth = getAuth(app);
    db = getFirestore(app);

    onAuthStateChanged(auth, (user) => {
      const connected = !!user && !user.isAnonymous;

      // ESCONDER A ÁREA DE LOGIN QUANDO CONECTADO
      panel.classList.toggle("hidden", connected);

      // MOSTRAR O PAINEL DO VIAJANTE
      dashboard.classList.toggle("hidden", !connected);

      // ESCONDER A BARRA ANTIGA
      signedInBar.classList.add("hidden");

      // ATUALIZAR CABEÇALHO
      updateHeaderProfile(user);

      // MOSTRAR OU ESCONDER O BOTÃO SAIR
      profileLogoutButton.hidden = !connected;

      if (connected) {
        $("accountGreeting").textContent =
          `Olá, ${user.displayName || "viajante"}!`;

        $("accountName").value = user.displayName || "";

        $("accountFeedback").textContent =
          "Seu perfil está conectado.";

        const miniAvatar = document.querySelector(".accountMiniAvatar");

        if (miniAvatar) {
          miniAvatar.replaceChildren();

          if (user.photoURL) {
            const photo = document.createElement("img");

            photo.src = user.photoURL;
            photo.alt = "Foto do viajante";

            miniAvatar.appendChild(photo);
          } else {
            miniAvatar.textContent = "👤";
          }
        }

        if (typeof window.renderAccount === "function") {
          window.renderAccount();
        }

      } else {
        $("accountGreeting").textContent = "Olá, viajante!";

        const miniAvatar = document.querySelector(".accountMiniAvatar");

        if (miniAvatar) {
          miniAvatar.textContent = "👤";
        }
      }
    });

  } catch (error) {
    message(
      "Não foi possível iniciar o Firebase. Confira firebase-config.js.",
      true
    );

    console.error(error);
  }
}
