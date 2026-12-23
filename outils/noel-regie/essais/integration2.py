# Essai d'intégration n° 2 : les cas moins courants, avec le vrai moteur.
import sys, asyncio, pathlib, json
from playwright.async_api import async_playwright
L, H = 1280, 800
OUT = pathlib.Path(__file__).parent / 'captures'
URL = 'http://localhost:8765/'
ok = lambda cond, texte: print(('  OK  ' if cond else '  ÉCHEC ') + texte)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'])
        # écran plus grand que la fenêtre : on n'est PAS en plein écran
        ctx = await b.new_context(viewport={'width': L, 'height': H}, screen={'width': 1920, 'height': 1080})
        pg = await ctx.new_page()
        soucis = []
        pg.on('console', lambda m: soucis.append((m.type, m.text[:300])) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: soucis.append(('erreur', str(e)[:400])))
        photo = lambda nom: pg.screenshot(path=str(OUT / f'j-{nom}.png'))
        chez = lambda code: pg.evaluate('code => document.getElementById("moteur").contentWindow.eval(code)', code)
        annonce = lambda: pg.inner_text('#annonce-texte')

        # l'appareil a un ancien calage sans nom (comme laissé par l'ancienne version)
        await pg.add_init_script('''if (!localStorage.getItem('prepare')) { localStorage.setItem('prepare', '1'); localStorage.setItem('noel-map', JSON.stringify({wall:null,mur:false,main:1,zones:[{id:1,k:'surface',q:[[.1,.1],[.5,.12],[.5,.6],[.1,.6]],note:'vieux mur'}],ecran:[1280,800]})); }''')
        await pg.goto(URL + '?diag'); await pg.wait_for_timeout(1800)

        print('1. Reprise du calage de l\'appareil, fenêtre réduite')
        noms = await pg.eval_on_selector_all('.case .lieu .nom', 'els => els.map(e => e.textContent)')
        ok('Calage de cet appareil' in noms, f'l\'ancien calage sans nom est rangé dans la liste : {noms}')
        await photo('1-lieux')
        print('      diag :', await pg.inner_text('#diag'))
        await pg.click('.case .lieu:has-text("Chambre") >> nth=0'); await pg.wait_for_timeout(900)
        ok('plein écran' in await pg.inner_text('#r-controles'), 'fenêtre réduite : ' + (await pg.inner_text('#r-controles')).strip())
        await photo('2-fenetre-reduite')

        print('2. Sans calage')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)
        await pg.click('#b-sans-calage'); await pg.wait_for_timeout(900)
        ok(await pg.inner_text('#r-nom') == 'Sans calage' and await pg.inner_text('#b-ajuster') == 'Caler ce mur', 'régie « Sans calage », bouton « Caler ce mur »')
        await photo('3-sans-calage')
        await pg.click('#b-choisir'); await pg.wait_for_timeout(300); await pg.click('.aventure >> nth=3'); await pg.wait_for_timeout(1800)
        ok(await chez('mode') == 'show' and await chez('map.zones.length') == 0 and await chez('map.wall') is None, 'La nuit du 24 jouée sans zone, sur le mur par défaut')
        await photo('4-nuit-sans-calage')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300); await pg.keyboard.press('Escape'); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)

        print('3. Nouveau lieu, hors ligne, puis retour du réseau')
        await pg.keyboard.press('n'); await pg.wait_for_timeout(250)
        await pg.keyboard.type('Salon'); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(400)
        ok(await pg.evaluate('document.body.dataset.ecran') == 'calage' and await pg.inner_text('#c-etat') == 'Pas encore enregistré', 'atelier ouvert sur un lieu vide, « Pas encore enregistré »')
        await pg.click('#c-zone'); await pg.click('#c-zone'); await pg.wait_for_timeout(150)
        # tirer le coin haut-gauche de la 2e zone vers le coin haut-droite de la 1re : l'aimant doit les réunir
        z = await pg.evaluate('JSON.parse(localStorage.getItem("noel-regie.brouillons") || "{}")')
        await pg.wait_for_timeout(400)
        z = (await pg.evaluate('JSON.parse(localStorage.getItem("noel-regie.brouillons"))'))['Salon']['data']['zones']
        a, c = z[1]['q'][0], z[0]['q'][1]
        await pg.keyboard.down('Alt'); await pg.mouse.move(a[0] * L, a[1] * H); await pg.mouse.down(); await pg.mouse.move(c[0] * L + 7, c[1] * H + 5, steps=8); await pg.mouse.up(); await pg.keyboard.up('Alt'); await pg.wait_for_timeout(500)
        z = (await pg.evaluate('JSON.parse(localStorage.getItem("noel-regie.brouillons"))'))['Salon']['data']['zones']
        ok(z[1]['q'][0] == z[0]['q'][1], 'l\'aimant : le coin tiré à 9 px d\'un autre vient se poser exactement dessus')
        await photo('5-nouveau-lieu')
        await pg.evaluate('fetch("/__panne?oui")'); await pg.wait_for_timeout(200)
        await pg.click('#c-termine'); await pg.wait_for_timeout(1500)
        print('      annonce :', await annonce())
        ok('partira en ligne' in await annonce() and await pg.evaluate('document.body.dataset.ecran') == 'zones', 'sans réseau : gardé sur l\'appareil, envoi promis, on continue')
        ok((await pg.evaluate('JSON.parse(localStorage.getItem("noel-regie.brouillons"))'))['Salon']['aEnvoyer'] is True, 'le brouillon est marqué « à envoyer »')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(400); await photo('6-lieux-en-attente')
        ok('Partira en ligne' in await pg.inner_text('.case .lieu:has-text("Salon")'), 'la carte du lieu le dit : « Partira en ligne au retour du réseau »')
        await pg.evaluate('fetch("/__panne").catch(()=>{})'); await pg.wait_for_timeout(300)
        await pg.evaluate('window.dispatchEvent(new Event("online"))'); await pg.wait_for_timeout(1500)
        print('      annonce :', await annonce())
        en_ligne = await pg.evaluate('fetch("/api/configs").then(r => r.json()).then(j => j.configs.map(c => c.nom))')
        ok('Salon' in en_ligne and 'Salon' not in (await pg.evaluate('JSON.parse(localStorage.getItem("noel-regie.brouillons") || "{}")')), f'au retour du réseau, « Salon » est parti tout seul : {en_ligne}')

        print('4. Conflit : le lieu change en ligne pendant qu\'on le retouche')
        await pg.click('.case .lieu:has-text("Salon")'); await pg.wait_for_timeout(900)
        await pg.click('#b-ajuster'); await pg.wait_for_timeout(300)
        await pg.click('#c-cache'); await pg.wait_for_timeout(200)
        # quelqu'un d'autre enregistre « Salon » entre-temps
        await pg.evaluate('''fetch("/api/configs").then(r => r.json()).then(j => { const c = j.configs.find(c => c.nom === "Salon"); c.data.zones[0].note = "modifié ailleurs"; return fetch("/api/configs/Salon?base=" + c.maj, {method: "PUT", body: JSON.stringify(c.data), headers: {"content-type": "application/json"}}); })''')
        await pg.wait_for_timeout(300)
        await pg.click('#c-enregistrer'); await pg.wait_for_timeout(700)
        ok(await pg.evaluate('document.getElementById("question").open') and 'a changé entre-temps' in await pg.inner_text('#q-titre'), 'le conflit est expliqué : « ' + await pg.inner_text('#q-titre') + ' »')
        await photo('7-conflit')
        await pg.click('#q-boutons button:has-text("Choisir un autre nom")'); await pg.wait_for_timeout(300)
        await pg.fill('#q-saisie', 'Salon bis'); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(800)
        en_ligne = await pg.evaluate('fetch("/api/configs").then(r => r.json()).then(j => Object.fromEntries(j.configs.map(c => [c.nom, c.data.zones.length])))')
        ok(en_ligne.get('Salon bis') == 3 and en_ligne.get('Salon') == 2, f'ma version est gardée à côté sous un autre nom, l\'autre est intacte : {en_ligne}')
        await pg.click('#c-termine'); await pg.wait_for_timeout(500)

        print('5. Supprimer, puis annuler')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(400)
        await pg.click('.case:has-text("Salon bis") .lieu-menu'); await pg.wait_for_timeout(250)
        await pg.click('#q-boutons button:has-text("Supprimer")'); await pg.wait_for_timeout(600)
        ok('Salon bis' not in await pg.evaluate('fetch("/api/configs").then(r => r.json()).then(j => j.configs.map(c => c.nom))'), 'supprimé sur le serveur')
        await pg.click('#annonce-action'); await pg.wait_for_timeout(700)
        ok('Salon bis' in await pg.evaluate('fetch("/api/configs").then(r => r.json()).then(j => j.configs.map(c => c.nom))'), '« Annuler » le remet sur le serveur')

        print('6. Le calage sans nom de l\'appareil s\'ouvre et se joue')
        await pg.click('.case .lieu:has-text("Calage de cet appareil")'); await pg.wait_for_timeout(900)
        ok('pas encore enregistré' in (await pg.inner_text('#r-controles')).lower(), (await pg.inner_text('#r-controles')).strip().replace('\n', ' | '))
        await pg.click('#b-choisir'); await pg.wait_for_timeout(300); await pg.click('.saynete >> nth=4'); await pg.wait_for_timeout(1500)
        ok(await chez('map.zones.length') == 1 and await chez('map.zones[0].note') == 'vieux mur', 'le moteur joue avec ce calage')
        await photo('8-six-seven')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)

        print('\nSOUCIS :', [s for s in soucis if 'noel.baiji.fr' not in s[1] and 'ERR_' not in s[1] and '404' not in s[1]] or 'aucun')
        await b.close()
asyncio.run(main())
