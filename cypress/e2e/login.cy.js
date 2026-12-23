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

  // ↓ fungsi bantu diletakkan di sini
  const klikLoginDanCekAlert = (pesan) => {
    const alertStub = cy.stub();
    cy.on('window:alert', alertStub);

    cy.get('button').contains(/^Login$/).click();

    cy.wrap(alertStub).should('have.been.calledWith', pesan);
  };

  it('DIAGNOSA koneksi API', () => {
    cy.request({
      url: 'https://forum-api.dicoding.dev/v1/users',
      failOnStatusCode: false,
    }).then((res) => {
      const cors = res.headers['access-control-allow-origin'];
      throw new Error(`STATUS: ${res.status}, CORS: ${cors}`);
    });
  });

  it('should display login page correctly', () => {
    cy.get('input[placeholder="email"]').should('be.visible');
    cy.get('input[placeholder="Password"]').should('be.visible');
    cy.get('button').contains(/^Login$/).should('be.visible');
  });

  it('should display alert when email is empty', () => {
    klikLoginDanCekAlert('"email" is not allowed to be empty');
  });

  it('should display alert when password is empty', () => {
    cy.get('input[placeholder="email"]').type('test@gmail.com');
    klikLoginDanCekAlert('"password" is not allowed to be empty');
  });

  it('should display alert when email and password are wrong', () => {
    cy.get('input[placeholder="email"]').type('test@gmail.com');
    cy.get('input[placeholder="Password"]').type('wrong_password');
    klikLoginDanCekAlert('User ID or password is wrong');
  });

  it('should display homepage when email and password are correct', () => {
    cy.on('window:alert', (message) => {
      throw new Error(`ALERT DARI APLIKASI: ${message}`);
    });

    cy.get('input[placeholder="email"]').type('aksa31@gmail.com');
    cy.get('input[placeholder="Password"]').type('123456');
    cy.get('button').contains(/^Login$/).click();

    cy.get('nav.navigation', { timeout: 15000 }).should('be.visible');
    cy.get('button').contains('Sign Out').should('be.visible');
  });
});