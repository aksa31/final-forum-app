/**
 * - Login spec
 *   - should display login page correctly
 *   - should display alert when email is empty
 *   - should display alert when password is empty
 *   - should display alert when email and password are wrong
 *   - should display homepage when email and password are correct
 */

describe('login spec', () => {
  beforeEach(() => {
    cy.visit('http://127.0.0.1:5173/');
  });
  it('should display login page correctly', () => {
    cy.visit('http://127.0.0.1:5173/');

    // memverifikasi elemen yang harus tampak pada halaman login
    cy.get('input[placeholder="email"]').should('be.visible');
    cy.get('input[placeholder="Password"]').should('be.visible');
    cy.get('button').contains(/^Login$/).should('be.visible');
  });

  it('should display alert when mail is empty', () => {
    cy.get('button').contains(/^Login$/).click();

    cy.on('window:alert', (str) => {
      expect(str).to.equal('"email" is not allowed to be empty');
    });
  });

  it('should display alert when password is empty', () => {
    // mengisi email
    cy.get('input[placeholder="email"]').type('test@gmail.com');

    // klik tombol login tanpa mengisi password
    cy.get('button').contains(/^Login$/).click();

    // memverifikasi window.alert untuk menampilkan pesan dari API
    cy.on('window:alert', (str) => {
      expect(str).to.equal('"password" is not allowed to be empty');
    });
  });

  it('should display alert when email and password are wrong', () => {
    // mengisi email
    cy.get('input[placeholder="email"]').type('test@gmail.com');

    // mengisi password yang salah
    cy.get('input[placeholder="Password"]').type('wrong_password');

    // menekan tombol Login
    cy.get('button').contains(/^Login$/).click();

    // memverifikasi window.alert untuk menampilkan pesan dari API
    cy.on('window:alert', (str) => {
      expect(str).to.equal('User ID or password is wrong');
    });
  });

  it('should display homepage when email and password are correct', () => {
    cy.intercept('POST', '**/login').as('login');
    cy.on('window:alert', (str) => cy.log(`ALERT: ${str}`));

    cy.get('input[placeholder="email"]').type('aksa31@gmail.com');
    cy.get('input[placeholder="Password"]').type('123456');
    cy.get('button').contains(/^Login$/).click();

    cy.wait('@login').then(({ request, response }) => {
      expect(request.url).to.not.include('undefined');
      expect(response.statusCode).to.equal(200);
    });

    cy.get('nav.navigation', { timeout: 15000 }).should('be.visible');
    cy.get('button').contains('Sign Out').should('be.visible');
  });
})