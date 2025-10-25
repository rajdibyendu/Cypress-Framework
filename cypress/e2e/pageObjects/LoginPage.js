import HomePage from "./HomePage.js"
class LoginPage{
    
    locators = {
        username : "#username",
        password : "#password",
        submit: "#submit"
    }

    visit(){
        const c = Cypress.env("url")
        cy.log("url is "+c)
        cy.visit(c)
    }

    setUsername(username){
        cy.get(this.locators.username).type(username);
    }

    setPassword(password){
        cy.get(this.locators.password).type(password);
    }

    clickSubmitButton(){
        cy.get(this.locators.submit).click();
        return new HomePage
    }
}

export default LoginPage;