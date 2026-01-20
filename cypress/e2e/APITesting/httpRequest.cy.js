describe("HTTP Resquest", ()=>{
  it("GET", ()=>{
    cy.request('GET', 'https://jsonplaceholder.typicode.com/posts/1')
    .its('status')
    .should('equal', 200)
  })

  it('POST', ()=>{
    cy.request({
      method: 'POST',
      url:'https://jsonplaceholder.typicode.com/posts/',
      body:{
        title:'test Post',
        body:"This is a post call",
        userId:1
      }
    })
    .its('status')
    .should('equal', 201)
  })

  it('PUT', ()=>{
    cy.request({
      method:'PUT',
      url:'https://jsonplaceholder.typicode.com/posts/1',
      body:{
        title:'test PUT',
        body:"This is a PUT call",
        userId:1 ,
        
      }
    })
    .its('status')
    .should('equal', 200)
  })

  it("DELETE", ()=>{
    cy.request('DELETE','https://jsonplaceholder.typicode.com/posts/1' )
    .its('status')
    .should('equal', 200)
  })

})