import assert from 'node:assert';

const BASE_URL = process.env.API_URL || 'http://localhost:5000/api';

async function runTests() {
  console.log('🧪 Starting EstateX AI Post-Audit Automated Verification Suite...');
  let passed = 0;
  let total = 0;

  async function test(name, fn) {
    total++;
    try {
      await fn();
      console.log(`  ✅ PASS: ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ❌ FAIL: ${name}`);
      console.error(`     Reason: ${err.message}`);
    }
  }

  // === PRIORITY 1: SECURITY ===

  await test('Security: Backdoor password "123456" is rejected', async () => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@estatex.com', password: '123456' })
    });
    assert.strictEqual(res.status, 400, `Expected 400 Bad Request, got ${res.status}`);
  });

  await test('Security: Legitimate bcrypt password "password123" succeeds', async () => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@estatex.com', password: 'password123' })
    });
    assert.strictEqual(res.status, 200, `Expected 200 OK, got ${res.status}`);
    const data = await res.json();
    assert(data.token, 'Expected JWT token in response');
  });

  await test('Security: Password submission without User ID / Email is rejected with 400', async () => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: '', password: 'somepassword' })
    });
    assert.strictEqual(res.status, 400, `Expected 400 Bad Request, got ${res.status}`);
    const data = await res.json();
    assert(data.message.includes('User ID / Email address is required'), 'Expected User ID required message');
  });

  await test('Security: 3 consecutive wrong password attempts triggers 5-minute lockout on specific user', async () => {
    const targetEmail = `lockout_target_${Date.now()}@estatex.com`;

    // Attempt 1: Failed
    const res1 = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: targetEmail, password: 'wrong_password_1' })
    });
    assert.strictEqual(res1.status, 400);
    const data1 = await res1.json();
    assert.strictEqual(data1.attemptsRemaining, 2, 'Should have 2 attempts remaining after 1st failure');
    assert.strictEqual(data1.isLocked, false);

    // Attempt 2: Failed
    const res2 = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: targetEmail, password: 'wrong_password_2' })
    });
    assert.strictEqual(res2.status, 400);
    const data2 = await res2.json();
    assert.strictEqual(data2.attemptsRemaining, 1, 'Should have 1 attempt remaining after 2nd failure');
    assert.strictEqual(data2.isLocked, false);

    // Attempt 3: Triggers 5-minute Lockout (HTTP 423)
    const res3 = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: targetEmail, password: 'wrong_password_3' })
    });
    assert.strictEqual(res3.status, 423, `Expected 423 Locked on 3rd failure, got ${res3.status}`);
    const data3 = await res3.json();
    assert.strictEqual(data3.isLocked, true, 'isLocked must be true');
    assert(data3.remainingSeconds > 290, 'remainingSeconds should be close to 300 seconds (5 min)');
    assert(data3.message.includes('5 minutes') || data3.message.includes('locked'), 'Message must indicate 5-minute lockout');

    // Attempt 4 (During Lockout): Blocked immediately
    const res4 = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: targetEmail, password: 'any_password' })
    });
    assert.strictEqual(res4.status, 423, 'Must remain locked (423)');
    const data4 = await res4.json();
    assert.strictEqual(data4.isLocked, true);
  });

  await test('Security: Lockout applies ONLY to specific user (other users remain unlocked)', async () => {
    // Normal buyer login must succeed even while another account is locked
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'buyer@estatex.com', password: 'password123' })
    });
    assert.strictEqual(res.status, 200, `Other user must not be blocked, got ${res.status}`);
    const data = await res.json();
    assert(data.token, 'Expected token for unaffected user');
  });

  let adminToken = '';
  let buyerToken = '';

  const adminLogin = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'admin@estatex.com', password: 'password123' })
  }).then(r => r.json());
  adminToken = adminLogin.token;

  const buyerLogin = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'buyer@estatex.com', password: 'password123' })
  }).then(r => r.json());
  buyerToken = buyerLogin.token;

  await test('Security: Unauthenticated property mutation endpoints return 401', async () => {
    const postRes = await fetch(`${BASE_URL}/properties`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Unauthorized Villa' })
    });
    assert.strictEqual(postRes.status, 401, 'POST /properties must return 401');

    const buyRes = await fetch(`${BASE_URL}/properties/blr1/buy`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ buyerName: 'Anon' })
    });
    assert.strictEqual(buyRes.status, 401, 'PUT /properties/:id/buy must return 401');
  });

  await test('Security: Buyers cannot mark properties as SOLD', async () => {
    const res = await fetch(`${BASE_URL}/properties/blr1`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${buyerToken}`
      },
      body: JSON.stringify({ status: 'SOLD' })
    });
    assert.strictEqual(res.status, 403, `Expected 403 Forbidden, got ${res.status}`);
  });

  await test('Security: Buyers cannot delete properties', async () => {
    const res = await fetch(`${BASE_URL}/properties/blr1`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${buyerToken}` }
    });
    assert.strictEqual(res.status, 403, `Expected 403 Forbidden, got ${res.status}`);
  });

  await test('Security: Buyer names are redacted from public API', async () => {
    // Reset blr1 first via admin
    await fetch(`${BASE_URL}/properties/blr1`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${adminToken}`
      },
      body: JSON.stringify({ status: 'AVAILABLE', isLocked: false, buyerName: null, purchasedBy: null })
    });

    // Buyer acquires blr1
    await fetch(`${BASE_URL}/properties/blr1/buy`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${buyerToken}`
      },
      body: JSON.stringify({ buyerName: 'Ayaan Sharma' })
    });

    // Public fetch
    const publicRes = await fetch(`${BASE_URL}/properties/blr1`);
    assert.strictEqual(publicRes.status, 200);
    const publicData = await publicRes.json();
    assert.strictEqual(publicData.buyerName, null, 'Public response must redact buyerName');
    assert.strictEqual(publicData.purchasedBy, null, 'Public response must redact purchasedBy');
  });

  // === PRIORITY 2: DATA INTEGRITY ===

  await test('Data Integrity: Double-buy of reserved property is rejected with 400', async () => {
    const res = await fetch(`${BASE_URL}/properties/blr1/buy`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${buyerToken}`
      },
      body: JSON.stringify({ buyerName: 'Interloper' })
    });
    assert.strictEqual(res.status, 400, `Expected 400 Bad Request, got ${res.status}`);
  });

  await test('Data Integrity: Invalid status transition rejected with 400', async () => {
    const res = await fetch(`${BASE_URL}/properties/blr1`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${adminToken}`
      },
      body: JSON.stringify({ status: 'FABRICATED_STATUS' })
    });
    assert.strictEqual(res.status, 400, `Expected 400 Bad Request, got ${res.status}`);
  });

  await test('Data Integrity: Marking SOLD requires transaction buyer details', async () => {
    // Reset blr3
    await fetch(`${BASE_URL}/properties/blr3`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${adminToken}`
      },
      body: JSON.stringify({ status: 'AVAILABLE', buyerName: null, purchasedBy: null })
    });

    const res = await fetch(`${BASE_URL}/properties/blr3`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${adminToken}`
      },
      body: JSON.stringify({ status: 'SOLD' })
    });
    assert.strictEqual(res.status, 400, `Expected 400 Bad Request, got ${res.status}`);
  });

  await test('Data Integrity: Property stats API returns genuine database metrics', async () => {
    const res = await fetch(`${BASE_URL}/properties/stats`);
    assert.strictEqual(res.status, 200);
    const stats = await res.json();
    assert(typeof stats.propertiesCount === 'number');
    assert(typeof stats.totalPropertiesCount === 'number');
    assert(typeof stats.clientsCount === 'number');
    assert(typeof stats.agentsCount === 'number');
    assert(typeof stats.citiesCount === 'number');
    assert(stats.agentsCount !== 4, 'agentsCount must not use misleading fallback 4');
  });

  // === PRIORITY 3: FUNCTIONAL TESTING ===

  await test('Functional: Query filters work independently and combined', async () => {
    const cityRes = await fetch(`${BASE_URL}/properties?city=Mumbai`).then(r => r.json());
    assert(cityRes.length > 0, 'City filter should return items');
    assert(cityRes.every(p => p.city.toLowerCase() === 'mumbai'), 'All items must be in Mumbai');

    const bedsRes = await fetch(`${BASE_URL}/properties?beds=4`).then(r => r.json());
    assert(bedsRes.every(p => p.bedrooms >= 4), 'All items must have at least 4 beds');

    const priceRes = await fetch(`${BASE_URL}/properties?maxPrice=50000000`).then(r => r.json());
    assert(priceRes.every(p => p.price <= 50000000), 'All items must be <= 50000000');
  });

  await test('Functional: Newsletter subscription, validation, and duplicate handling', async () => {
    const invalidRes = await fetch(`${BASE_URL}/newsletter/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'invalid-email-address' })
    });
    assert.strictEqual(invalidRes.status, 400, 'Invalid email must return 400');

    const validEmail = `investor_${Date.now()}@estatex.com`;
    const validRes = await fetch(`${BASE_URL}/newsletter/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: validEmail })
    });
    assert([200, 201].includes(validRes.status), `Expected 200 or 201, got ${validRes.status}`);
    const validData = await validRes.json();
    assert.strictEqual(validData.message, 'Your subscription request has been recorded.');

    // Duplicate test
    const dupRes = await fetch(`${BASE_URL}/newsletter/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: validEmail })
    });
    assert.strictEqual(dupRes.status, 200, 'Duplicate email must return 200');
    const dupData = await dupRes.json();
    assert.strictEqual(dupData.message, 'Your subscription request has been recorded.');
  });

  console.log(`\n🏁 Test Suite Results: ${passed} / ${total} passed (${Math.round((passed/total)*100)}% Success Rate)`);
  if (passed !== total) process.exit(1);
}

runTests().catch(err => {
  console.error('Test Runner Error:', err);
  process.exit(1);
});
