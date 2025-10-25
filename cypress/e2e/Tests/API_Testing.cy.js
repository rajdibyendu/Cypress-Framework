describe('API', ()=>{
    it('GET method',()=>{
        cy.request({
            method: "GET",
            url: "https://restful-booker.herokuapp.com/booking",
        }).then((response)=>{
            cy.log(response)
            cy.log(response.body.length)
            cy.log(response.body[0])
            expect(response.body[0]).to.have.property("bookingid")
            expect(response.body[0]).to.have.property("bookingid",747)
            cy.log(response.status)
            cy.log(response.statusText)
            cy.log(response.headers['content-type'])
            // console.log(JSON.stringify(response.body, null, 2));    //To print body as string on console
            // cy.log(JSON.stringify(response.body, null, 2));    //To print body as string on test runner
        })
    })

    it('GetBooking', ()=>{
        cy.request({
            method: "GET",
            url: "https://restful-booker.herokuapp.com/booking/1"
        }).then((response)=>{
            cy.log(JSON.stringify(response.body, null, 2))
            console.log(response)
            // expect(response.body).to.have.property("firstname", "Mark")
            expect(response.status).to.eq(200)
            expect(response.statusText).to.eq("OK")
            cy.log(response.body.firstname)
            cy.log(response.body.lastname)
            cy.log(response.body.bookingdates)
            // expect(response.body).to.have.property('bookingdates', '{"checkin": "2016-12-04","checkout": "2024-12-10"}')
        })
    })

    it.only('CreateToken', ()=>{
        cy.fixture('createToken').then((data)=>{
            cy.request({
                method: "POST",
                url: "https://restful-booker.herokuapp.com/auth",
                body: data
            }).then((response)=>{
                cy.log(JSON.stringify(response.body, null, 2))
                cy.log(response.body.token)
                cy.log(data)
                console.log(response)
                cy.log(response.requestBody)
            })
        })
        
    })
})