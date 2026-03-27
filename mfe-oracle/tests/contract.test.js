// shared/eventBus.js uses window.__NEOCITY_BUS__ as a singleton anchor.
// In a Node/Jest environment there is no window, so we polyfill it before
// requiring the module.
global.window = global;

// eventBus.js uses ESM `export default`; Babel compiles it to { default: ... }.
const eventBus = require('../../shared/eventBus').default;

// Reset all listeners between tests so they don't bleed into each other.
beforeEach(() => {
  eventBus.listeners = {};
});

// ---------------------------------------------------------------------------
// ÉVÉNEMENTS ENTRANTS — ce que mfe-oracle écoute
// ---------------------------------------------------------------------------

describe('mfe-oracle — événements entrants', () => {

  // hacker:command --------------------------------------------------------
  describe('hacker:command', () => {
    test('reçoit la commande "storm" avec le bon format', (done) => {
      eventBus.on('hacker:command', (data) => {
        expect(data).toHaveProperty('command');
        expect(typeof data.command).toBe('string');
        expect(data.command).toBe('storm');
        done();
      });
      eventBus.emit('hacker:command', { command: 'storm' });
    });

    test('reçoit la commande "blackout" avec le bon format', (done) => {
      eventBus.on('hacker:command', (data) => {
        expect(data).toHaveProperty('command');
        expect(data.command).toBe('blackout');
        done();
      });
      eventBus.emit('hacker:command', { command: 'blackout' });
    });

    test('reçoit la commande "reset" avec le bon format', (done) => {
      eventBus.on('hacker:command', (data) => {
        expect(data).toHaveProperty('command');
        expect(data.command).toBe('reset');
        done();
      });
      eventBus.emit('hacker:command', { command: 'reset' });
    });
  });

  // weather:change --------------------------------------------------------
  describe('weather:change', () => {
    test('reçoit une condition "storm" avec le bon format', (done) => {
      eventBus.on('weather:change', (data) => {
        expect(data).toHaveProperty('condition');
        expect(typeof data.condition).toBe('string');
        expect(data.condition).toBe('storm');
        done();
      });
      eventBus.emit('weather:change', { condition: 'storm' });
    });

    test('reçoit une condition "acid" avec le bon format', (done) => {
      eventBus.on('weather:change', (data) => {
        expect(data).toHaveProperty('condition');
        expect(data.condition).toBe('acid');
        done();
      });
      eventBus.emit('weather:change', { condition: 'acid' });
    });

    test('reçoit une condition "rainbow" avec le bon format', (done) => {
      eventBus.on('weather:change', (data) => {
        expect(data).toHaveProperty('condition');
        expect(data.condition).toBe('rainbow');
        done();
      });
      eventBus.emit('weather:change', { condition: 'rainbow' });
    });
  });

  // power:outage ----------------------------------------------------------
  describe('power:outage', () => {
    test('reçoit une sévérité "partial" avec le bon format', (done) => {
      eventBus.on('power:outage', (data) => {
        expect(data).toHaveProperty('severity');
        expect(typeof data.severity).toBe('string');
        expect(data.severity).toBe('partial');
        done();
      });
      eventBus.emit('power:outage', { severity: 'partial' });
    });

    test('reçoit une sévérité "total" avec le bon format', (done) => {
      eventBus.on('power:outage', (data) => {
        expect(data).toHaveProperty('severity');
        expect(data.severity).toBe('total');
        done();
      });
      eventBus.emit('power:outage', { severity: 'total' });
    });
  });

  // crowd:panic -----------------------------------------------------------
  describe('crowd:panic', () => {
    test('reçoit un niveau de panique avec le bon format', (done) => {
      eventBus.on('crowd:panic', (data) => {
        expect(data).toHaveProperty('level');
        expect(typeof data.level).toBe('number');
        done();
      });
      eventBus.emit('crowd:panic', { level: 82 });
    });

    test('le niveau est un nombre entre 0 et 100', (done) => {
      eventBus.on('crowd:panic', (data) => {
        expect(data.level).toBeGreaterThanOrEqual(0);
        expect(data.level).toBeLessThanOrEqual(100);
        done();
      });
      eventBus.emit('crowd:panic', { level: 45 });
    });
  });

  // hospital:alert --------------------------------------------------------
  describe('hospital:alert', () => {
    test('reçoit un statut "crisis" avec le bon format', (done) => {
      eventBus.on('hospital:alert', (data) => {
        expect(data).toHaveProperty('status');
        expect(typeof data.status).toBe('string');
        expect(data.status).toBe('crisis');
        done();
      });
      eventBus.emit('hospital:alert', { status: 'crisis' });
    });
  });

  // drone:formation -------------------------------------------------------
  describe('drone:formation', () => {
    test('reçoit une formation avec le bon format', (done) => {
      eventBus.on('drone:formation', (data) => {
        expect(data).toHaveProperty('formation');
        expect(typeof data.formation).toBe('string');
        done();
      });
      eventBus.emit('drone:formation', { formation: 'skull' });
    });

    test('accepte toutes les formations connues', () => {
      const formations = ['grid', 'skull', 'heart', 'X', 'chaos', 'off'];
      formations.forEach((formation) => {
        const handler = jest.fn();
        eventBus.on('drone:formation', handler);
        eventBus.emit('drone:formation', { formation });
        expect(handler).toHaveBeenCalledWith({ formation });
        eventBus.listeners['drone:formation'] = [];
      });
    });
  });

  // radio:broadcast -------------------------------------------------------
  describe('radio:broadcast', () => {
    test('reçoit un broadcast d\'urgence avec le bon format', (done) => {
      eventBus.on('radio:broadcast', (data) => {
        expect(data).toHaveProperty('message');
        expect(data).toHaveProperty('frequency');
        expect(data).toHaveProperty('isEmergency');
        expect(typeof data.message).toBe('string');
        expect(typeof data.frequency).toBe('string');
        expect(typeof data.isEmergency).toBe('boolean');
        expect(data.isEmergency).toBe(true);
        done();
      });
      eventBus.emit('radio:broadcast', {
        message: '⚠️ ALERTE MÉTÉO - Pluie toxique détectée. Restez chez vous.',
        frequency: '87.7',
        isEmergency: true,
      });
    });

    test('reçoit un broadcast normal avec le bon format', (done) => {
      eventBus.on('radio:broadcast', (data) => {
        expect(data).toHaveProperty('message');
        expect(data).toHaveProperty('frequency');
        expect(data).toHaveProperty('isEmergency');
        expect(data.isEmergency).toBe(false);
        done();
      });
      eventBus.emit('radio:broadcast', {
        message: 'Synthwave non-stop. La ville brille pour vous.',
        frequency: '87.7',
        isEmergency: false,
      });
    });
  });

});

// ---------------------------------------------------------------------------
// ÉVÉNEMENT SORTANT — ce que mfe-oracle émet
// ---------------------------------------------------------------------------

describe('mfe-oracle — événement sortant', () => {

  describe('oracle:prediction', () => {
    test('émet une prédiction avec threat (number) et recommendation (string)', (done) => {
      eventBus.on('oracle:prediction', (data) => {
        expect(data).toHaveProperty('threat');
        expect(data).toHaveProperty('recommendation');
        expect(typeof data.threat).toBe('number');
        expect(typeof data.recommendation).toBe('string');
        done();
      });
      eventBus.emit('oracle:prediction', {
        threat: 45,
        recommendation: 'ALERTE MÉTÉO : Toxicité en hausse. Probabilité de pluie acide : 94%.',
      });
    });

    test('le threat est un nombre entre 0 et 100', (done) => {
      eventBus.on('oracle:prediction', (data) => {
        expect(data.threat).toBeGreaterThanOrEqual(0);
        expect(data.threat).toBeLessThanOrEqual(100);
        done();
      });
      eventBus.emit('oracle:prediction', { threat: 72, recommendation: 'Situation critique.' });
    });
  });

});
