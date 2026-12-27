/**
 * Prépare le dépôt d'un fichier depuis l'espace projet d'une cliente.
 *
 * Le navigateur n'a aucun droit d'écriture sur le bucket : c'est le serveur,
 * une fois le lien de la cliente vérifié, qui choisit le chemin et délivre une
 * autorisation valable pour CE chemin uniquement. Le fichier part ensuite
 * directement du navigateur vers le stockage (uploadToSignedUrl), sans passer
 * par la fonction, donc sans limite de taille autre que celle du bucket.
 */
// deno-lint-ignore no-explicit-any
export async function prepareClientUpload(supabase: any, folder: string, fileName: string) {
  const safeName = fileName.replace(/[^a-zA-Z0-9._-]/g, "_");
  const path = `${folder}/${Date.now()}_${safeName}`;
  const { data, error } = await supabase.storage
    .from("mission-files")
    .createSignedUploadUrl(path);
  if (error) throw error;
  return { storage_path: path, upload_token: data.token as string };
}
