/**
 * - Login spec
 *   - should display login page correctly
 *   - should display alert when email is empty
 *   - should display alert when password is empty
 *   - should display alert when email and password are wrong
 *   - should display homepage when email and password are correct
 */

const API = 'https://forum-api.dicoding.dev/v1';

const user = {
  id: 'user-1',
  name: 'Aksa',
  email: 'aksa31@gmail.com',
  avatar: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=',
};

const sukses = (data) => ({
  statusCode: 200,
  body: { status: 'success', message: 'ok', data },
});

const gagal = (statusCode, message) => ({
  statusCode,
  body: { status: 'fail', message },
});

describe('login spec', () => {
  beforeEach(() => {
    // awalnya dianggap belum login
    cy.intercept('GET', `${API}/users/me`, gagal(401, 'Missing authentication'));
    cy.visit('http://127.0.0.1:5173/');
  });

  // stub jawaban login, klik tombol, lalu cek alert
  const klikLoginDanCekAlert = (statusCode, pesan) => {
    cy.intercept('POST', `${API}/login`, gagal(statusCode, pesan));

    const alertStub = cy.stub();
    cy.on('window:alert', alertStub);

    cy.get('button').contains(/^Login$/).click();

    cy.wrap(alertStub).should('have.been.calledWith', pesan);
  };

  it('should display login page correctly', () => {
    cy.get('input[placeholder="email"]').should('be.visible');
    cy.get('input[placeholder="Password"]').should('be.visible');
    cy.get('button').contains(/^Login$/).should('be.visible');
  });

  it('should display alert when email is empty', () => {
    klikLoginDanCekAlert(400, '"email" is not allowed to be empty');
  });

  it('should display alert when password is empty', () => {
    cy.get('input[placeholder="email"]').type('test@gmail.com');
    klikLoginDanCekAlert(400, '"password" is not allowed to be empty');
  });

  it('should display alert when email and password are wrong', () => {
    cy.get('input[placeholder="email"]').type('test@gmail.com');
    cy.get('input[placeholder="Password"]').type('wrong_password');
    klikLoginDanCekAlert(401, 'User ID or password is wrong');
  });

  it('should display homepage when email and password are correct', () => {
    cy.intercept('POST', `${API}/login`, sukses({ token: 'token-palsu' }));
    cy.intercept('GET', `${API}/users/me`, sukses({ user }));
    cy.intercept('GET', `${API}/users`, sukses({ users: [user] }));
    cy.intercept('GET', `${API}/threads`, sukses({ threads: [] }));

    cy.get('input[placeholder="email"]').type('aksa31@gmail.com');
    cy.get('input[placeholder="Password"]').type('123456');
    cy.get('button').contains(/^Login$/).click();

    cy.get('nav.navigation', { timeout: 15000 }).should('be.visible');
    cy.get('button').contains('Sign Out').should('be.visible');
  });
});