"""Exercise the bundle without the demo host. Start the server on port 3000."""
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox','--enable-unsafe-swiftshader'])
    page = browser.new_page(viewport={'width':480,'height':320})
    page.route("**/demo.js", lambda route: route.fulfill(body=""))
    page.goto("http://localhost:3000/")
    print(page.evaluate("""async () => {
      const w=TravelWorld.createTravelWorld(document.querySelector('canvas'))
      function check(v){if(!v)throw Error(JSON.stringify(w.snapshot()))}
      w.startJourney()
      w.setVehicle('sport')
      check(w.snapshot().vehicle==='sport')
      const pending=w.driveToCheckpoint(.1)
      w.pause()
      check(w.snapshot().state==='paused')
      w.resume()
      w.startJourney()
      check(await pending==='cancelled')
      const start=performance.now()
      check(await w.driveToCheckpoint(.25)==='completed')
      const seconds=(performance.now()-start)/1000
      if(seconds<9.95 || seconds>=14)throw Error("duration "+seconds)
      check(w.snapshot().remainingKm===165)
      const end=w.driveToCheckpoint(1)
      w.skip()
      check(await end==='completed')
      const final=w.arrive()
      w.dispose();w.dispose()
      check(await final==='cancelled' && w.snapshot().state==='disposed')
      return {seconds, bridge:'OK'}
    }"""))
    browser.close()
