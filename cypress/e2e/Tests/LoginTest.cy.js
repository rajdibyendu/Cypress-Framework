import LoginPage from "../pageObjects/LoginPage.js"
const lp = new LoginPage()
describe("login suite", ()=>{
    it("login test", ()=>{
        lp.visit()
        lp.setUsername("student")
        lp.setPassword("Password123")
        lp.clickSubmitButton().verifyTitle("Logged In Successfully")
        let c = cy.task('log', "This is task msg")
        cy.log(`mag is ${c}`)

    })
})