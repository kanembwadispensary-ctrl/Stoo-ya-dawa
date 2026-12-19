# STOO YA DAWA — Hatua za kuweka mtandaoni

## 1. Msimamizi wa kwanza (mara moja tu)
1. Firebase Console > Authentication > Users > Add user (barua pepe + password yako).
2. Nakili **User UID** ya mtumiaji huyo.
3. Firestore Database > Start collection > ID: `users` > Document ID: (bandika UID)
   Fields (string): `name` = jina lako, `email` = barua pepe yako, `role` = `admin`

## 2. Sheria za usalama
Firestore Database > Rules > futa zote > bandika yaliyomo ya `firestore.rules` > Publish.

## 3. Kuweka app mtandaoni (kompyuta, Node.js imewekwa)
    npm install -g firebase-tools
    firebase login
    firebase init     (chagua project stoo-ya-dawa; usibadilishe faili zilizopo)
    firebase deploy
Link ya app itakuwa: https://stoo-ya-dawa.web.app

## 4. Matumizi
- Ingia kama msimamizi > Zaidi > weka vituo, ongeza watumiaji, mipangilio.
- Simu: fungua link kwenye Chrome > menyu > "Add to Home screen".
- Offline: kazi inaendelea na kulandanishwa mtandao ukirudi. Mtumiaji aingie mara ya kwanza akiwa na intaneti.
