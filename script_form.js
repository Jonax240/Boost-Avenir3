const URL_SUPABASE = "https://vdjzbrzplbnmyswkongf.supabase.co"; // votre URL de projet
const CLE_ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZkanpicnpwbGJubXlzd2tvbmdmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA2NTkxNjcsImV4cCI6MjA5NjIzNTE2N30.bgo3MKHqD1xA01Lu8-qRD2OKOd3plITj_cGam7BmBok"; // votre clé anon (Project Settings → API)
const supabase = window.supabase.createClient(URL_SUPABASE, CLE_ANON);

const form = document.querySelector("#contact");
const confirmation = document.querySelector("#confirmation");

form.addEventListener("submit", async (event) => {
  event.preventDefault(); // empêche le rechargement de la page

  const nom = document.querySelector("#nom").value;
  const email = document.querySelector("#email").value;
  const message = document.querySelector("#message").value;

  if (!nom || !email.includes("@") || !message) {
    confirmation.textContent = "Remplis tous les champs avec un e-mail valide.";
    return;
  }

  const { error } = await supabase
    .from("contacts")
    .insert({ nom: nom, email: email, message: message });

  if (error) {
    confirmation.textContent = "Oups, l'envoi a échoué. Réessaie.";
    console.error(error);
  } else {
    confirmation.textContent = `Merci ${nom}, ton message a bien été enregistré.`;
    form.reset();
  }
});