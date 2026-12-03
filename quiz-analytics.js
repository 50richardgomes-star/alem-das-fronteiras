// Registro anônimo dos resultados do Quiz de Viagem no Cloud Firestore.
import { getApp, getApps, initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const allowedRegions = new Set(["Bahia", "Rio de Janeiro", "São Paulo"]);
let saving = false;

async function saveQuizResult(event) {
  if (saving) return;
  const result = event.detail || {};
  if (!allowedRegions.has(result.region)) {
    console.warn("Resultado do quiz ignorado: região fora das três regiões monitoradas.");
    return;
  }

  saving = true;
  try {
    const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
    const auth = getAuth(app);
    const db = getFirestore(app);
    let user = auth.currentUser;

    // Visitantes sem cadastro recebem uma sessão anônima; nenhuma informação pessoal é enviada.
    if (!user) {
      const credential = await signInAnonymously(auth);
      user = credential.user;
    }

    await addDoc(collection(db, "quizResults"), {
      uid: user.uid,
      region: result.region,
      destinationId: String(result.destinationId || ""),
      destinationName: String(result.destinationName || ""),
      createdAt: serverTimestamp()
    });
    console.info("Resultado do quiz registrado no Firebase.");
  } catch (error) {
    // Falha na gravação não impede o resultado nem o funcionamento do quiz.
    console.error("Não foi possível registrar o resultado do quiz no Firebase:", error);
  } finally {
    saving = false;
  }
}

window.addEventListener("adf:quiz-result", saveQuizResult);
