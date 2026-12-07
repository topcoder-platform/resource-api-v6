const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { test } = require('node:test');
const prisma = require('../clients/prismaClient');
const { migrateResourceRole } = require('../migrators/migrateResourceRole');
const { migrateResourceRolePhaseDependency } = require('../migrators/migrateResourceRolePhaseDependency');
const { migrateResource } = require('../migrators/migrateResource');
const { migrateResource: migrateResourceBatch } = require('../migrators/migrateResourceBatch');

test('migrate the PostgreSQL fixtures', async (t) => {
  const fixtures = path.join(__dirname, 'mocks');
  const previousDirectory = process.cwd();
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'resource-migrations-'));
  t.after(async () => {
    process.chdir(previousDirectory);
    fs.rmSync(directory, { recursive: true, force: true });
    await prisma.$disconnect();
  });
  fs.mkdirSync(path.join(directory, 'logs'));
  process.chdir(directory);

  await t.test('resource roles', async () => {
    const file = path.join(fixtures, 'mock_ResourceRole.json');
    await migrateResourceRole(file);
    const ids = JSON.parse(fs.readFileSync(file, 'utf8')).map(role => role.id);
    assert.equal(await prisma.resourceRole.count({ where: { id: { in: ids } } }), ids.length);
  });

  await t.test('resource role phase dependencies', async () => {
    const file = path.join(fixtures, 'mock_ResourceRolePhaseDependency.json');
    await migrateResourceRolePhaseDependency(file);
    const records = JSON.parse(fs.readFileSync(file, 'utf8'));
    const ids = records.map(record => record.id);
    const pairs = new Set(records.map(record => JSON.stringify([record.phaseId, record.resourceRoleId])));
    assert.equal(await prisma.resourceRolePhaseDependency.count({ where: { id: { in: ids } } }), pairs.size);
  });

  const file = path.join(fixtures, 'mock_Resource.json');
  const ids = fs.readFileSync(file, 'utf8').trim().split('\n').map(line => JSON.parse(line)._source.id);
  for (const [name, migrate] of [['resources', migrateResource], ['resources in batches', migrateResourceBatch]]) {
    await t.test(name, async () => {
      await migrate(file);
      assert.equal(await prisma.resource.count({ where: { id: { in: ids } } }), ids.length);
      assert.equal(fs.existsSync('logs/resource_errors.log'), false);
    });
  }
});
