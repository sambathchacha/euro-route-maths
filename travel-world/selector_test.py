"""Check map filtering, changing route from a quiz and the dynamic destination."""
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox','--enable-unsafe-swiftshader'])
    page = browser.new_page(viewport={'width':390,'height':700})
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    page.goto('http://localhost:3000/')
    page.click('#choose')
    page.select_option('#map','france')
    page.select_option('#from','marseille')
    page.select_option('#to','nice')
    page.click('#flip')
    assert page.input_value('#from')=='nice'
    assert page.input_value('#to')=='marseille'
    assert 'Littoral' in page.inner_text('#info')
    page.click('#go')
    page.click('#leave')
    assert page.inner_text('#cities').lower()=='nice → marseille'
    page.click('#skip')
    page.click('#quiz .change')
    page.locator('#examples button').nth(1).click()
    page.click('#go')
    page.click('#leave')
    assert page.inner_text('#cities').lower()=='zurich → milan'
    for solution in ['12','9','15']:
        page.click('#skip')
        page.wait_for_selector('#quiz[open]')
        page.keyboard.type(solution)
        page.keyboard.press('Enter')
        page.wait_for_selector('#quiz[open]',state='hidden')
    page.click('#skip')
    page.wait_for_selector('#finish[open]')
    assert 'Milan' in page.inner_text('#finish')
    assert not errors,errors
    print('Selector and journey OK')
    browser.close()
