# Serveur de l'assistant IA (Gemini)

1. Obtenez une clé gratuite sur https://aistudio.google.com/apikey
2. Dans ce dossier, copiez `.env.example` en `.env` et collez la clé dans `GEMINI_API_KEY`
3. Lancez le serveur : `npm start`  (Node 18+ requis, aucune installation de paquets)
4. Dans un autre terminal, lancez le site comme d'habitude : `npm start` à la racine

La clé reste dans `server/.env` (ignoré par git) : elle n'est jamais envoyée au navigateur.
Pour changer l'apparence de la bulle : variables en haut de `src/components/ChatAssistant.css`.
