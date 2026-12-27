-- Les dépôts des clientes passent désormais par une autorisation délivrée par
-- les fonctions upload-client-file et update-client-action, après vérification
-- du lien de la cliente. Plus aucune écriture anonyme n'est nécessaire, ni dans
-- le stockage ni dans la table files (l'enregistrement se fait en service_role).
--
-- Ces deux règles bloquaient d'ailleurs tous les dépôts depuis le 19/06/2026 :
-- leur EXISTS sur missions ne trouvait plus rien, la lecture anonyme de
-- missions ayant été retirée le même jour.
DROP POLICY IF EXISTS "Anon can upload client files" ON storage.objects;
DROP POLICY IF EXISTS "anon_insert_client_files" ON public.files;
