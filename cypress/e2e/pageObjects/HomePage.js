class HomePage{
    
    locators = {
        title: ".post-title"
    }

    verifyTitle(message){
        cy.get(this.locators.title).should('have.text',message)
    }
}

export default HomePage