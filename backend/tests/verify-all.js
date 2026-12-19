import assert from 'node:assert/strict';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getJwtSecret } from '../src/config/jwt.js';
import {
  getAccountLockoutInfo,
  registerFailedLoginAttempt,
  clearFailedLoginAttempts,
  securityLockoutTracker,
} from '../src/controllers/authController.js';
import { protect, authorize } from '../src/middleware/auth.js';

let passed = 0;
async function test(name, fn) {
  await fn();
  console.log(`PASS: ${name}`);
  passed++;
}

async function run() {
  // 1. Runtime JWT secret is strong and non-empty
  await test('JWT secret is generated with high entropy and never hardcoded', () => {
    const prev = process.env.JWT_SECRET;
    delete process.env.JWT_SECRET;
    const secret = getJwtSecret();
    assert.ok(typeof secret === 'string' && secret.length >= 32, 'Secret must be >= 32 chars');
    assert.notEqual(secret, 'estatex_secret_key');
    if (prev !== undefined) process.env.JWT_SECRET = prev;
  });

  // 2. bcrypt hashing works and rejects wrong password
  await test('bcrypt hashes password securely and rejects mismatch', async () => {
    const hash = await bcrypt.hash('StrongPass!123', 10);
    assert.notEqual(hash, 'StrongPass!123');
    assert.equal(await bcrypt.compare('StrongPass!123', hash), true);
    assert.equal(await bcrypt.compare('WrongPass!123', hash), false);
  });

  // 3. Per-account lockout triggers on 3 failed attempts
  await test('Account lockout triggers after 3 consecutive failed attempts', () => {
    const email = 'lockout-test@example.com';
    securityLockoutTracker.clear();

    const r1 = registerFailedLoginAttempt(email);
    assert.equal(r1.isLocked, false);
    assert.equal(r1.attemptsRemaining, 2);

    const r2 = registerFailedLoginAttempt(email);
    assert.equal(r2.isLocked, false);
    assert.equal(r2.attemptsRemaining, 1);

    const r3 = registerFailedLoginAttempt(email);
    assert.equal(r3.isLocked, true);
    assert.equal(r3.attemptsRemaining, 0);
    assert.ok(r3.remainingSeconds > 0);
  });

  // 4. Lockout is isolated per account
  await test('Account lockout is isolated per email identifier', () => {
    const other = getAccountLockoutInfo('another-user@example.com');
    assert.equal(other.isLocked, false);
    assert.equal(other.failedAttempts, 0);
  });

  // 5. Clearing failed attempts resets lock state
  await test('Clearing failed attempts resets account lockout', () => {
    const email = 'lockout-test@example.com';
    clearFailedLoginAttempts(email);
    const info = getAccountLockoutInfo(email);
    assert.equal(info.isLocked, false);
    assert.equal(info.failedAttempts, 0);
  });

  // 6. Auth middleware rejects missing token with 401
  await test('protect middleware rejects missing Bearer token with 401', async () => {
    let statusCode = null;
    let body = null;
    const req = { headers: {} };
    const res = {
      status(code) { statusCode = code; return this; },
      json(payload) { body = payload; return this; },
    };
    await protect(req, res, () => { throw new Error('Should not call next()'); });
    assert.equal(statusCode, 401);
    assert.match(body.message, /no token/i);
  });

  // 7. Auth middleware rejects forged mock/demo tokens with 401
  await test('protect middleware rejects forged demo/mock tokens with 401', async () => {
    for (const fake of ['demo-jwt-token-123', 'mock_jwt_token_for_admin']) {
      let statusCode = null;
      const req = { headers: { authorization: `Bearer ${fake}` } };
      const res = {
        status(code) { statusCode = code; return this; },
        json() { return this; },
      };
      await protect(req, res, () => { throw new Error(`Bypassed with ${fake}`); });
      assert.equal(statusCode, 401, `Expected 401 for ${fake}`);
    }
  });

  // 8. authorize middleware enforces role check
  await test('authorize middleware blocks unauthorized roles with 403', () => {
    let statusCode = null;
    let calledNext = false;
    const mw = authorize('admin');
    const res = {
      status(code) { statusCode = code; return this; },
      json() { return this; },
    };
    mw({ user: { role: 'buyer' } }, res, () => { calledNext = true; });
    assert.equal(statusCode, 403);
    assert.equal(calledNext, false);

    mw({ user: { role: 'admin' } }, res, () => { calledNext = true; });
    assert.equal(calledNext, true);
  });

  // 9. Signed JWT round-trip works with runtime secret
  await test('JWT signed with getJwtSecret verifies cleanly', () => {
    const token = jwt.sign({ id: 'u1' }, getJwtSecret(), { expiresIn: '1h' });
    const decoded = jwt.verify(token, getJwtSecret());
    assert.equal(decoded.id, 'u1');
  });

  console.log(`\nAll ${passed}/9 security verification tests PASSED.`);
}

run().catch((err) => {
  console.error('TEST FAILURE:', err);
  process.exit(1);
});
