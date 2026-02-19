import { describe, it } from 'node:test';
import * as assert from 'node:assert/strict';
import { encodeTSON, decodeTSON } from '../tson/index.js';
import * as model from '../model/impl.js';
import * as base from '../model/base.js';

describe('TSON + Model integration', () => {
  it('should round-trip Pair through TSON', () => {
    const pair = new model.Pair();
    pair.key = 'tsonKey';
    pair.value = 'tsonValue';

    const json = pair.toJson();
    const encoded = encodeTSON(json);
    const decoded = decodeTSON(encoded) as Record<string, any>;

    const restored = new model.Pair(decoded);
    assert.strictEqual(restored.key, 'tsonKey');
    assert.strictEqual(restored.value, 'tsonValue');
  });

  it('should round-trip Project through TSON', () => {
    const project = new model.Project();
    project.name = 'TsonProject';
    project.description = 'Encoded via TSON';
    project.isPublic = false;
    project.isDeleted = false;
    project.tags = ['tson', 'test'];
    project.acl.owner = 'tsonUser';

    const json = project.toJson();
    const encoded = encodeTSON(json);
    const decoded = decodeTSON(encoded) as Record<string, any>;

    const restored = new model.Project(decoded);
    assert.strictEqual(restored.name, 'TsonProject');
    assert.strictEqual(restored.description, 'Encoded via TSON');
    assert.strictEqual(restored.isPublic, false);
    assert.deepStrictEqual(restored.tags, ['tson', 'test']);
    assert.strictEqual(restored.acl.owner, 'tsonUser');
  });

  it('should round-trip Team through TSON with polymorphic factory', () => {
    const team = new model.Team();
    team.name = 'TsonTeam';
    team.email = 'team@test.com';
    team.acl.owner = 'admin';
    team.roles = ['viewer'];

    const json = team.toJson();
    const encoded = encodeTSON(json);
    const decoded = decodeTSON(encoded) as Record<string, any>;

    // Use polymorphic factory
    const restored = base.UserBase.createFromJson(decoded);
    assert.ok(restored instanceof base.TeamBase);
    assert.strictEqual((restored as any).name, 'TsonTeam');
    assert.strictEqual((restored as any).email, 'team@test.com');
  });

  it('should round-trip Acl with Aces through TSON', () => {
    const acl = new model.Acl();
    acl.owner = 'testOwner';

    const p1 = new model.Principal();
    p1.principalId = 'pid1';
    const ace1 = new model.Ace();
    ace1.principals = [p1];
    const p2 = new model.Principal();
    p2.principalId = 'pid2';
    const ace2 = new model.Ace();
    ace2.principals = [p2];
    acl.aces = [ace1, ace2];

    const json = acl.toJson();
    const encoded = encodeTSON(json);
    const decoded = decodeTSON(encoded) as Record<string, any>;

    const restored = new model.Acl(decoded);
    assert.strictEqual(restored.owner, 'testOwner');
    assert.strictEqual(restored.aces.length, 2);
    assert.strictEqual(restored.aces[0].principals[0].principalId, 'pid1');
    assert.strictEqual(restored.aces[1].principals[0].principalId, 'pid2');
  });

  it('should round-trip list of objects through TSON', () => {
    const pairs = [
      (() => { const p = new model.Pair(); p.key = 'a'; p.value = '1'; return p; })(),
      (() => { const p = new model.Pair(); p.key = 'b'; p.value = '2'; return p; })(),
      (() => { const p = new model.Pair(); p.key = 'c'; p.value = '3'; return p; })(),
    ];

    const jsonList = pairs.map(p => p.toJson());
    const encoded = encodeTSON(jsonList);
    const decoded = decodeTSON(encoded) as Record<string, any>[];

    assert.strictEqual(decoded.length, 3);
    const restored = decoded.map(d => new model.Pair(d));
    assert.strictEqual(restored[0].key, 'a');
    assert.strictEqual(restored[1].value, '2');
    assert.strictEqual(restored[2].key, 'c');
  });

  it('should round-trip Document with meta Pairs through TSON', () => {
    const project = new model.Project();
    project.name = 'MetaProject';

    const meta1 = new model.Pair();
    meta1.key = 'author';
    meta1.value = 'Alice';
    const meta2 = new model.Pair();
    meta2.key = 'version';
    meta2.value = '2.0';
    project.meta = [meta1, meta2];

    const json = project.toJson();
    const encoded = encodeTSON(json);
    const decoded = decodeTSON(encoded) as Record<string, any>;

    const restored = new model.Project(decoded);
    assert.strictEqual(restored.name, 'MetaProject');
    assert.strictEqual(restored.meta.length, 2);
    assert.strictEqual(restored.meta[0].key, 'author');
    assert.strictEqual(restored.meta[0].value, 'Alice');
    assert.strictEqual(restored.meta[1].key, 'version');
    assert.strictEqual(restored.meta[1].value, '2.0');
  });
});
