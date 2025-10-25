describe("tests", () => {
    it("Base URL", () => {

        //Base URL
        const a = Cypress.config('baseUrl')
        cy.visit("/practice-test-login")
        cy.log("baseUrl = " + a)
    })

    it("Work with Multiple region", () => {
        const region = Cypress.env('qa')

        //visit qa region
        cy.visit(region.url + "/practice-test-login")   //add path if required
        cy.log("Variable 1 (url) = " + region.url)
        cy.log("Variable 2 (regionName) = " + region.regionName)

        //use qa fixture file
        cy.fixture(`${region.regionName}Profile.json`).then((data) => { //fixture name is taking as qaProfile.json
            cy.log("fixture - id = " + data.id)
            cy.log("fixture - name = " + data.name)
            cy.log("fixture - email = " + data.email)
        })
    })

    it("cy.task()", () => {
        //cy.task() is used to run node.js code from your test for e.g. access file system, DB or OS-level stuff
        //add methods in cypress.config.js inside setupNodeEvents
        cy.task('log', "message").then((data) => {
            cy.log("Message  = " + data)
        })
        cy.task('cal', { a: 2, b: 4 }).then((data) => {
            cy.log("Sum = " + data)
        })
    })

    it("Browser properties", () => {
        cy.log("channel = " + Cypress.browser.channel)
        cy.log("displayName = " + Cypress.browser.displayName)
        cy.log("family = " + Cypress.browser.family)
        cy.log("info = " + Cypress.browser.info)
        cy.log("isHeaded = " + Cypress.browser.isHeaded)
        cy.log("majorVersion = " + Cypress.browser.majorVersion)
        cy.log("minSupportedVersion = " + Cypress.browser.minSupportedVersion)
        cy.log("name = " + Cypress.browser.name)
        cy.log("path = " + Cypress.browser.path)
        cy.log("unsupportedVersion = " + Cypress.browser.unsupportedVersion)
        cy.log("version = " + Cypress.browser.version)
        cy.log("warning = " + Cypress.browser.warning)
    })

    it("Print all menu", () => {
        cy.visit("https://practicetestautomation.com/practice-test-login")
        cy.wait(2000)
        cy.get("#menu-primary-items li a").each(($el) => {
            cy.log($el.text())
        })
    })

    it("Debugger", () => {
        cy.visit("https://practicetestautomation.com/practice-test-login")
        console.log("log 1")
        cy.get("#menu-primary-items li a").click()
        console.log("log 2")
    })

    it("Click all menu 1", () => {
        let arr = [];
        cy.visit("https://practicetestautomation.com/practice-test-login")
        cy.wait(2000)
        cy.get("#menu-primary-items li a").each(($el) => {
            arr.push($el.text())
        }).then(() => {
            for (let i = 0; i < arr.length; i++) {
                cy.contains(arr[i]).click()
                cy.wait(3000)
            }
        })
    })

    it("Click all menu 2", () => {
        cy.visit("https://practicetestautomation.com/practice-test-login")
        cy.wait(2000)
        cy.get("#menu-primary-items li a").each(($el, index) => {
            cy.get("#menu-primary-items li a").eq(index).click()    /*Working - Here, you’re not using $el or its text at all.
            Instead, on every iteration Cypress runs cy.get(...) again and finds the index-th element in the current DOM.
            That means Cypress re-queries a fresh DOM element each time.*/
            cy.wait(2000)
        })
    })

    it("Click all menu 3", () => {
        cy.visit("https://practicetestautomation.com/practice-test-login")
        cy.wait(2000)
        cy.get("#menu-primary-items li a").each(($el) => {
            cy.contains($el.text()).click() /*Working - $el.text() = string (plain text, no DOM reference).
            Cypress searches the current page for an element with that text.
            Not stale, but may fail if the new page doesn’t contain the same text.*/
            cy.wait(2000)
        })
    })

    it("Click all menu 4", () => {
        cy.visit("https://practicetestautomation.com/practice-test-login")
        cy.wait(2000)
        cy.get("#menu-primary-items li a").each(($el) => {
            cy.wrap($el).click()    //Not working - After the first click, page reloads → $el points to the old document → Cypress throws “detached from DOM”.
            cy.wait(2000)
        })
    })

    it("Click all menu 2", () => {
        cy.visit("https://practicetestautomation.com/practice-test-login")
        cy.wait(2000)
        cy.get("#menu-primary-items li a").each(($el, index) => {
            cy.get($el).eq(index).click()   // Not working - Stale element
            cy.wait(2000)
        })
    })

    it.only("iframe", () => {
        cy.visit("http://the-internet.herokuapp.com/iframe")
        cy.wait(2000)
        // cy.get('.tox-editor-container').then(($el)=>{
        //     cy.log($el.text())
        // })
        cy.get('#mce_0_ifr').its('0.contentDocument.body').then(cy.wrap).then(($el)=>{
            cy.log($el.text())
        })
    })

})