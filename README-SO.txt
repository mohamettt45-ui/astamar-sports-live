ASTAMAR — API-FOOTBALL SETUP (Somali)

Faylasha:
- index.html
- netlify/functions/sports.js
- netlify.toml

MUHIIM:
Netlify Function lama daabici karo adigoo index.html keliya drag-and-drop gareeya.
Waa in mashruuca oo dhan lagu deploy-gareeyaa Git (GitHub) ama Netlify CLI.
Netlify docs: https://docs.netlify.com/build/functions/get-started/

1) Environment Variable:
Netlify dashboard > Site configuration > Environment variables
Name: APISPORTS_KEY
Value: API key-gaaga (ha gelin HTML ama GitHub).
Hubi in scope-ku ku jiro Functions, haddii ikhtiyaarkaas muuqdo.
Kadib redeploy samee.

2) Habka Netlify CLI (Windows):
- Ku rakib Node.js haddii uusan kombiyuutarka ku jirin.
- Fur folder-ka ASTAMAR ee aad ZIP-ka ka soo saartay.
- Folder-ka dhexdiisa fur Terminal / Command Prompt.
- Geli amarradan mid-mid:

  npm install -g netlify-cli
  netlify login
  netlify link
  netlify deploy --prod

Marka netlify link ku weydiiyo site, dooro site-ka aad rabto in ASTAMAR lagu cusboonaysiiyo.
netlify.toml wuxuu dejinayaa publish folder iyo functions folder.

3) Tijaabi marka deploy-gu dhammaado:
https://YOUR-SITE.netlify.app/.netlify/functions/sports?action=live
https://YOUR-SITE.netlify.app/.netlify/functions/sports?action=fixtures
https://YOUR-SITE.netlify.app/.netlify/functions/sports?action=standings

Xogta:
- Live Matches: fixtures live=all
- Fixtures: 20-ka kulan ee xiga
- Standings: Premier League (league 39), xilli-ciyaareedka sanadka hadda socda

Fiiro:
API-Football plan-kaaga ayaa xaddidi kara leagues/fixtures iyo tirada requests.
Function-ku wuxuu isticmaalaa cache headers si loo yareeyo requests-ka.
