describe("Hero Section", () => {
  it("loads and displays intro", () => {
    cy.visit("/");
    cy.contains("Hi, I'm Zaid").should("exist");
    cy.contains("View Projects").should("exist");
  });

  it("opens resume link", () => {
    cy.get("a[href='/Zaid_Hedaya_Resume2025.pdf']").should("exist");
  });
});
