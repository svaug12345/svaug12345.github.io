# Essai d'intégration : la nouvelle régie pilote le VRAI moteur (sans ses sons),
# sur le serveur d'essai local. On vérifie chaque étape et on photographie.
import sys, asyncio, pathlib, json
from playwright.async_api import async_playwright
L, H = (int(sys.argv[1]), int(sys.argv[2])) if len(sys.argv) > 2 else (1280, 800)
OUT = pathlib.Path(__file__).parent / 'captures'
URL = 'http://localhost:8765/'
ok = lambda cond, texte: print(('  OK  ' if cond else '  ÉCHEC ') + texte)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'])
        ctx = await b.new_context(viewport={'width': L, 'height': H}, screen={'width': L, 'height': H})
        pg = await ctx.new_page()
        soucis = []
        pg.on('console', lambda m: soucis.append((m.type, m.text[:300])) if m.type in ('error', 'warning') else None)
        pg.on('pageerror', lambda e: soucis.append(('erreur', str(e)[:400])))
        photo = lambda nom: pg.screenshot(path=str(OUT / f'i-{nom}-{L}x{H}.png'))
        chez = lambda code: pg.evaluate('code => document.getElementById("moteur").contentWindow.eval(code)', code)

        await pg.goto(URL); await pg.wait_for_timeout(1800)
        print('1. Lieux')
        cartes = await pg.eval_on_selector_all('.case .lieu .nom', 'els => els.map(e => e.textContent)')
        ok(len(cartes) == 3, f'trois lieux lus sur le serveur : {cartes}')
        ok(await pg.evaluate('typeof document.getElementById("moteur").contentWindow.play') == 'function', 'le moteur d\'origine est chargé dans son cadre')
        ok(await chez('getComputedStyle(document.getElementById("menu")).display') == 'none', 'son menu d\'origine est caché')
        await photo('1-lieux')

        print('2. Zones et scène')
        await pg.click('.case .lieu >> nth=0'); await pg.wait_for_timeout(1300)
        ok(await pg.evaluate('document.body.dataset.ecran') == 'zones', 'écran des zones')
        print('     ', await pg.inner_text('#r-nom'), '|', await pg.inner_text('#r-meta'), '|', (await pg.inner_text('#r-controles')).strip() or '(rien à régler)')
        await photo('2-zones')
        await pg.keyboard.press('Enter'); await pg.wait_for_timeout(500)
        affiches = await pg.eval_on_selector_all('.aventure img', 'els => els.map(e => e.naturalWidth)')
        ok(all(w == 440 for w in affiches), f'affiches des aventures reprises du moteur : {affiches}')
        sayn = await pg.eval_on_selector_all('.saynete', 'els => els.map(e => e.textContent)')
        ok(len(sayn) == 10, f'{len(sayn)} saynètes lues dans le moteur')
        await photo('3-programme')

        print('3. Spectacle : une saynète')
        await pg.click('.saynete >> nth=1'); await pg.wait_for_timeout(2500)
        etat = await chez('JSON.stringify({mode, solo, ambOnly, zones: map.zones.length, main: map.main, EP: !!EP})')
        print('      moteur :', etat)
        e = json.loads(etat)
        ok(e['mode'] == 'show' and e['zones'] == 7, 'le moteur joue, avec les 7 zones du lieu')
        ok(await pg.evaluate('document.body.classList.contains("en-scene")') and float(await pg.evaluate('getComputedStyle(document.getElementById("moteur")).opacity')) == 1, 'le cadre du spectacle est visible, la régie cachée')
        await photo('4-saynete')
        await pg.keyboard.press('ArrowRight'); await pg.wait_for_timeout(600)
        ok(json.loads(await chez('JSON.stringify({a: ambOnly})'))['a'] == 2, 'la touche → passe à la saynète suivante')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(500)
        ok(await chez('mode') == 'menu' and await pg.evaluate('document.body.dataset.ecran') == 'zones', 'Échap : le moteur s\'arrête, retour à la régie')
        ok('Le petit train' in await pg.evaluate('document.activeElement.textContent'), 'le curseur revient sur la saynète jouée')

        print('4. Spectacle : une aventure, puis les 4 à la suite')
        await pg.click('.aventure >> nth=0'); await pg.wait_for_timeout(2500)
        print('      moteur :', await chez('JSON.stringify({mode, solo, suite, advT: Math.round(advT*10)/10})'))
        ok(await chez('mode') == 'show' and await chez('solo') == -2, 'L\'aventure de Gaby est lancée')
        await photo('5-aventure')
        await pg.mouse.move(300, 300); await pg.mouse.move(320, 310); await pg.wait_for_timeout(200)
        ok(await pg.evaluate('getComputedStyle(document.getElementById("pendant")).display') == 'flex', 'bouger la souris montre les commandes')
        await photo('6-commandes')
        await pg.click('#p-regie'); await pg.wait_for_timeout(400)
        ok(await chez('mode') == 'menu', 'le bouton « Revenir à la régie » arrête le spectacle')
        await pg.click('[data-jouer="aventures"]'); await pg.wait_for_timeout(1500)
        ok(await chez('JSON.stringify(suite)') == '[-3,-5,-6]' and await chez('solo') == -2, 'les 4 à la suite : Gaby d\'abord, puis les trois autres en file')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(400)

        print('5. Histoire en 3D (Mamichon)')
        await pg.click('.aventure >> nth=1'); await pg.wait_for_timeout(2500)
        mode = await chez('mode')
        if mode == 'show': ok(True, 'Mamichon est lancée (3D disponible ici)'); await photo('7-mamichon'); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(400)
        else: ok(await pg.evaluate('document.body.dataset.ecran') == 'zones', 'pas de 3D ici : retour à la régie avec le message : « ' + await pg.inner_text('#annonce-texte') + ' »'); await photo('7-sans-3d')

        print('6. Son et indice')
        async def programme(ouvert):
            if (await pg.get_attribute('#b-choisir', 'aria-expanded') == 'true') != ouvert: await pg.click('#b-choisir'); await pg.wait_for_timeout(350)
        await pg.click('#b-son'); ok(await chez('opt.son') is False and json.loads(await pg.evaluate('localStorage.getItem("noel-opt")'))['son'] is False, 'couper le son : réglé dans le moteur et gardé en mémoire')
        await pg.click('#b-son'); ok(await chez('opt.son') is True, 'son remis')
        await programme(True)
        await pg.fill('#champ-indice', 'Regarde sous le sapin'); ok(await chez('opt.indice') == 'Regarde sous le sapin', 'l\'indice de la Mère Noël arrive dans le moteur')
        await pg.fill('#champ-indice', '')
        await programme(False)

        print('7. Calage : retouche, refus d\'une zone creusée, aimant, enregistrement')
        await pg.click('#b-ajuster'); await pg.wait_for_timeout(400)
        ok(await pg.evaluate('document.body.dataset.ecran') == 'calage', 'atelier ouvert')
        # zone 2 du lieu « Façade » : coin haut-droite
        x, y = L * 0.9397916507720948, H * 0.17015055002009996
        await pg.mouse.move(x, y); await pg.mouse.down(); await pg.mouse.move(x + 20, y - 12, steps=5); await pg.mouse.up(); await pg.wait_for_timeout(150)
        ok(await pg.inner_text('#c-etat') == 'Modifié, pas enregistré', 'un coin déplacé : « Modifié, pas enregistré »')
        # tirer ce coin très loin à l'intérieur creuserait la zone : le geste doit être refusé à partir d'un certain point
        await pg.mouse.move(x + 20, y - 12); await pg.mouse.down(); await pg.mouse.move(L * 0.55, H * 0.42, steps=12); await pg.mouse.up(); await pg.wait_for_timeout(500)
        convexe = await pg.evaluate('''() => { const q = JSON.parse(localStorage.getItem('noel-regie.brouillons'))['Façade'].data.zones[1].q.map(p => [p[0]*innerWidth, p[1]*innerHeight]); return q.every((p,i) => { const a=q[(i+1)%4], b=q[(i+2)%4]; return (a[0]-p[0])*(b[1]-a[1])-(a[1]-p[1])*(b[0]-a[0]) > 30; }); }''')
        ok(convexe, 'la zone reste convexe même en tirant le coin trop loin')
        await photo('8-calage')
        await pg.keyboard.press('Control+z'); await pg.keyboard.press('Control+z'); await pg.wait_for_timeout(200)
        ok(await pg.inner_text('#c-etat') == 'Enregistré', 'deux « défaire » : retour exact à la version enregistrée')
        # recaler l'ensemble
        await pg.click('#c-bloc'); await pg.wait_for_timeout(150); await photo('9-recaler')
        for _ in range(5): await pg.keyboard.press('ArrowRight')
        await pg.keyboard.press('Shift+ArrowDown'); await pg.wait_for_timeout(150)
        dec = await pg.evaluate('''() => { const z = JSON.parse(localStorage.getItem('noel-regie.brouillons') || '{}')['Façade']; return z ? [Math.round((z.data.zones[1].q[0][0] - 0.4872916507720948) * innerWidth * 10) / 10, Math.round((z.data.zones[1].q[0][1] - 0.10858821339917067) * innerHeight * 10) / 10] : null; }''')
        await pg.wait_for_timeout(400)
        dec = await pg.evaluate('''() => { const z = JSON.parse(localStorage.getItem('noel-regie.brouillons') || '{}')['Façade']; return z ? [Math.round((z.data.zones[1].q[0][0] - 0.4872916507720948) * innerWidth * 10) / 10, Math.round((z.data.zones[1].q[0][1] - 0.10858821339917067) * innerHeight * 10) / 10] : null; }''')
        ok(dec == [5, 10], f'recaler l\'ensemble aux flèches : tout est décalé de {dec} pixels (attendu [5, 10])')
        await pg.click('#c-termine'); await pg.wait_for_timeout(700)
        ok(await pg.evaluate('document.body.dataset.ecran') == 'zones' and 'enregistré' in await pg.inner_text('#annonce-texte'), '« Enregistrer et terminer » : ' + await pg.inner_text('#annonce-texte'))
        serveur = await pg.evaluate('fetch("/api/configs").then(r => r.json()).then(j => j.configs.find(c => c.nom === "Façade"))')
        ok(abs((serveur['data']['zones'][1]['q'][0][0] - 0.4872916507720948) * L - 5) < .01 and serveur['data']['ecran'] == [L, H], 'le serveur a bien reçu le calage décalé, avec la taille d\'écran')
        ok(await pg.evaluate('localStorage.getItem("noel-regie.brouillons")') in ('{}', None), 'plus de brouillon une fois enregistré')

        print('8. Le calage enregistré est bien celui que joue le moteur')
        await programme(True); await pg.click('.saynete >> nth=0'); await pg.wait_for_timeout(1200)
        ok(abs(await chez('map.zones[1].q[0][0]') - serveur['data']['zones'][1]['q'][0][0]) < 1e-9, 'le moteur joue avec le calage retouché')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)

        print('\nSOUCIS :', [s for s in soucis if 'noel.baiji.fr' not in s[1] and 'ERR_' not in s[1]] or 'aucun', '\n(ignorés : les appels du moteur à son adresse en ligne, injoignable d\'ici :', sum(1 for s in soucis if 'noel.baiji.fr' in s[1] or 'ERR_' in s[1]), ')')
        await b.close()
asyncio.run(main())
