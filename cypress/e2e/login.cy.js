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
    cy.intercept('POST', '**/login', {
      statusCode: 200,
      body: {
        status: 'success',
        message: 'ok',
        data: { token: 'fake-token' },
      },
    }).as('login');

    cy.intercept('GET', '**/users/me', {
      statusCode: 200,
      body: {
        status: 'success',
        message: 'ok',
        data: {
          user: {
            id: 'user-1',
            name: 'Aksa',
            email: 'aksa31@gmail.com',
            avatar: 'https://ui-avatars.com/api/?name=Aksa',
          },
        },
      },
    }).as('getOwnProfile');

    cy.intercept('GET', '**/users', {
      statusCode: 200,
      body: { status: 'success', message: 'ok', data: { users: [] } },
    });

    cy.intercept('GET', '**/threads', {
      statusCode: 200,
      body: { status: 'success', message: 'ok', data: { threads: [] } },
    });

    // mengisi email
    cy.get('input[placeholder="email"]').type('aksa31@gmail.com');

    // mengisi password
    cy.get('input[placeholder="Password"]').type('123456');

    // menekan tombol Login
    cy.get('button').contains(/^Login$/).click();

    // memverifikasi bahwa elemen yang berada di homepage ditampilkan
    // cy.get('nav.navigation', { timeout: 15000 }).should('be.visible');
    cy.get('button').contains('Sign Out').should('be.visible');
  });
})