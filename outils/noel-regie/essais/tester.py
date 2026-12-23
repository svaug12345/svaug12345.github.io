# Parcourt la maquette avec Chrome sans écran et photographie chaque étape.
# Usage : python3 essais/tester.py [largeur hauteur] [suffixe-d-adresse]
import sys, asyncio, pathlib
from playwright.async_api import async_playwright

L = int(sys.argv[1]) if len(sys.argv) > 2 else 1280
H = int(sys.argv[2]) if len(sys.argv) > 2 else 800
SUFFIXE = sys.argv[3] if len(sys.argv) > 3 else ''
ICI = pathlib.Path(__file__).parent
PAGE = (ICI.parent / 'maquette.html').as_uri() + SUFFIXE
OUT = ICI / 'captures'

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        ctx = await b.new_context(viewport={'width': L, 'height': H}, screen={'width': L, 'height': H})
        pg = await ctx.new_page()
        soucis = []
        pg.on('console', lambda m: soucis.append(('console.' + m.type, m.text)) if m.type in ('error', 'warning') else None)
        pg.on('pageerror', lambda e: soucis.append(('erreur', str(e))))
        photo = lambda nom: pg.screenshot(path=str(OUT / f'{nom}-{L}x{H}.png'))

        await pg.goto(PAGE); await pg.wait_for_timeout(120)
        await photo('00-attente')
        await pg.wait_for_timeout(900)
        await photo('01-lieux')
        print('focus :', await pg.evaluate('document.activeElement.className + " | " + document.activeElement.innerText.slice(0,40).replace(/\\n/g," / ")'))

        # choisir le 3e lieu au clavier (touche 3)
        await pg.keyboard.press('3'); await pg.wait_for_timeout(1500)
        await photo('02-zones')
        print('lieu :', await pg.inner_text('#r-nom'), '|', await pg.inner_text('#r-meta'))
        print('contrôles :', await pg.inner_text('#r-controles'))
        await pg.keyboard.press('m'); await pg.wait_for_timeout(200); await photo('03-zones-cadres')
        await pg.keyboard.press('m'); await pg.wait_for_timeout(200); await photo('04-zones-aplats')
        await pg.keyboard.press('m'); await pg.wait_for_timeout(200)
        await pg.keyboard.press('h'); await pg.wait_for_timeout(200); await photo('05-zones-seules')
        await pg.keyboard.press('h'); await pg.wait_for_timeout(200)

        # ouvrir le programme (Entrée sur le bouton principal)
        await pg.keyboard.press('Enter'); await pg.wait_for_timeout(500)
        await photo('06-programme')
        print('focus programme :', await pg.evaluate('document.activeElement.innerText'))
        await pg.keyboard.press('ArrowRight'); await pg.keyboard.press('ArrowRight'); await pg.keyboard.press('ArrowDown')
        print('après → → ↓ :', await pg.evaluate('document.activeElement.id || document.activeElement.innerText'))

        # lancer une saynète
        await pg.click('.saynete:nth-child(2)'); await pg.wait_for_timeout(700)
        await photo('07-spectacle')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(400)
        print('retour, focus :', await pg.evaluate('document.activeElement.innerText'))

        # atelier de calage
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)
        await pg.keyboard.press('c'); await pg.wait_for_timeout(400)
        await photo('08-calage')
        # choisir la zone 2 (clic au milieu) puis tirer un coin
        await pg.mouse.click(L * .7, H * .3); await pg.wait_for_timeout(150)
        await photo('09-calage-zone')
        await pg.mouse.move(L * .9398, H * .1702); await pg.mouse.down(); await pg.mouse.move(L * .96, H * .14, steps=6); await pg.mouse.up()
        await pg.wait_for_timeout(150)
        await photo('10-calage-modifie')
        print('état :', await pg.inner_text('#c-etat'), '| bouton :', await pg.inner_text('#c-termine'))
        await pg.keyboard.press('h'); await pg.wait_for_timeout(150); await photo('11-calage-reduit')
        await pg.keyboard.press('h')
        await pg.click('#c-termine'); await pg.wait_for_timeout(700)
        await photo('12-apres-enregistrement')
        print('après :', await pg.evaluate('document.body.dataset.ecran'), '|', await pg.inner_text('#annonce-texte'))

        # retour aux lieux, nouveau lieu
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(400)
        await pg.keyboard.press('n'); await pg.wait_for_timeout(300)
        await photo('13-nouveau-lieu')
        await pg.keyboard.type('Chambre'); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(200)
        print('nom pris :', await pg.inner_text('#q-erreur'))
        await pg.fill('#q-saisie', 'Salon'); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(400)
        await photo('14-calage-vide')
        await pg.click('#c-zone'); await pg.click('#c-zone'); await pg.click('#c-cache'); await pg.wait_for_timeout(200)
        await photo('15-calage-nouvelles-zones')
        await pg.click('#c-sans'); await pg.wait_for_timeout(500)
        await photo('16-zones-pas-enregistre')
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(400)
        await photo('17-lieux-avec-brouillon')

        # suppression
        await pg.click('.lieu-menu >> nth=0'); await pg.wait_for_timeout(250)
        await photo('18-supprimer')
        await pg.keyboard.press('Escape')

        print('\nSOUCIS :', soucis if soucis else 'aucun')
        await b.close()
asyncio.run(main())
