import { describe, it } from 'node:test';
import * as assert from 'node:assert/strict';

// Import impl to trigger class registration
import * as model from '../model/impl.js';
import * as base from '../model/base.js';
import * as Vocabulary from '../model/vocabulary.js';

describe('Model', () => {
  describe('construction with defaults', () => {
    it('should create Pair with default values', () => {
      const pair = new model.Pair();
      assert.strictEqual(pair.key, '');
      assert.strictEqual(pair.value, '');
    });

    it('should create Url with default uri', () => {
      const url = new model.Url();
      assert.strictEqual(url.uri, '');
    });

    it('should create Acl with default owner and empty aces', () => {
      const acl = new model.Acl();
      assert.strictEqual(acl.owner, '');
      assert.ok(Array.isArray(acl.aces));
      assert.strictEqual(acl.aces.length, 0);
    });

    it('should create Project with inherited defaults', () => {
      const project = new model.Project();
      // From PersistentObject
      assert.strictEqual(project.id, '');
      assert.strictEqual(project.rev, '');
      assert.strictEqual(project.isDeleted, false);
      // From Document
      assert.strictEqual(project.name, '');
      assert.strictEqual(project.description, '');
      assert.strictEqual(project.version, '');
      assert.strictEqual(project.isPublic, true);
      assert.ok(Array.isArray(project.tags));
      assert.strictEqual(project.tags.length, 0);
      assert.ok(Array.isArray(project.meta));
      assert.strictEqual(project.meta.length, 0);
      assert.ok(Array.isArray(project.urls));
      // acl should be an Acl object
      assert.ok(project.acl != null);
      assert.strictEqual(project.acl.owner, '');
    });

    it('should create User with defaults', () => {
      const user = new model.User();
      assert.strictEqual(user.email, '');
      assert.strictEqual(user.isValidated, true);
      assert.strictEqual(user.domain, '');
      assert.ok(Array.isArray(user.roles));
      assert.strictEqual(user.invitedByUsername, '');
      assert.strictEqual(user.invitationCounts, 0);
      assert.strictEqual(user.maxInvitation, 0);
    });

    it('should create Team (subclass of User) with defaults', () => {
      const team = new model.Team();
      // Inherited from User
      assert.strictEqual(team.email, '');
      assert.strictEqual(team.isValidated, true);
      // Inherited from Document
      assert.strictEqual(team.name, '');
      assert.strictEqual(team.isPublic, true);
      // Inherited from PersistentObject
      assert.strictEqual(team.isDeleted, false);
    });
  });

  describe('toJson', () => {
    it('should serialize Pair to JSON', () => {
      const pair = new model.Pair();
      pair.key = 'myKey';
      pair.value = 'myValue';
      const json = pair.toJson();
      assert.strictEqual(json['kind'], 'Pair');
      assert.strictEqual(json['key'], 'myKey');
      assert.strictEqual(json['value'], 'myValue');
    });

    it('should serialize Project with nested objects', () => {
      const project = new model.Project();
      project.name = 'TestProject';
      project.description = 'A test';
      project.isPublic = false;
      project.acl.owner = 'testUser';
      project.tags = ['science', 'data'];

      const json = project.toJson();
      assert.strictEqual(json['kind'], 'Project');
      assert.strictEqual(json['name'], 'TestProject');
      assert.strictEqual(json['description'], 'A test');
      assert.strictEqual(json['isPublic'], false);
      assert.deepStrictEqual(json['tags'], ['science', 'data']);
      assert.strictEqual(json['acl']['kind'], 'Acl');
      assert.strictEqual(json['acl']['owner'], 'testUser');
    });

    it('should serialize Team with kind=Team', () => {
      const team = new model.Team();
      team.name = 'myTeam';
      const json = team.toJson();
      assert.strictEqual(json['kind'], 'Team');
      assert.strictEqual(json['name'], 'myTeam');
    });

    it('should serialize Acl with aces list', () => {
      const acl = new model.Acl();
      acl.owner = 'owner1';
      const ace = new model.Ace();
      const principal = new model.Principal();
      principal.principalId = 'pid1';
      ace.principals = [principal];
      acl.aces = [ace];
      const json = acl.toJson();
      assert.strictEqual(json['owner'], 'owner1');
      assert.ok(Array.isArray(json['aces']));
      assert.strictEqual(json['aces'].length, 1);
      assert.strictEqual(json['aces'][0]['kind'], 'Ace');
    });
  });

  describe('fromJson', () => {
    it('should deserialize Pair from JSON', () => {
      const json = { kind: 'Pair', key: 'k1', value: 'v1' };
      const pair = new model.Pair(json);
      assert.strictEqual(pair.key, 'k1');
      assert.strictEqual(pair.value, 'v1');
    });

    it('should deserialize Project from JSON', () => {
      const json = {
        kind: 'Project',
        id: 'proj1',
        rev: '1-abc',
        name: 'MyProject',
        description: 'desc',
        isDeleted: false,
        isPublic: true,
        version: '1.0',
        tags: ['tag1'],
        acl: { kind: 'Acl', owner: 'user1', aces: [] },
        createdDate: { kind: 'Date', value: '2024-01-01' },
        lastModifiedDate: { kind: 'Date', value: '2024-01-02' },
        urls: [],
        meta: [],
        url: { kind: 'Url', uri: '' },
      };
      const project = new model.Project(json);
      assert.strictEqual(project.id, 'proj1');
      assert.strictEqual(project.rev, '1-abc');
      assert.strictEqual(project.name, 'MyProject');
      assert.strictEqual(project.description, 'desc');
      assert.strictEqual(project.isPublic, true);
      assert.deepStrictEqual(project.tags, ['tag1']);
      assert.strictEqual(project.acl.owner, 'user1');
    });

    it('should deserialize Team from JSON with inherited fields', () => {
      const json = {
        kind: 'Team',
        id: 'team1',
        rev: '1-rev',
        name: 'TeamA',
        email: 'team@test.com',
        isValidated: true,
        isDeleted: false,
        isPublic: false,
        domain: 'test.com',
        description: '',
        version: '',
        roles: ['admin'],
        invitedByUsername: '',
        invitationCounts: 5,
        maxInvitation: 10,
        tags: [],
        acl: { kind: 'Acl', owner: 'admin', aces: [] },
        teamAcl: { kind: 'Acl', owner: 'admin', aces: [] },
        billingInfo: { kind: 'BillingInfo' },
        createdDate: { kind: 'Date', value: '' },
        lastModifiedDate: { kind: 'Date', value: '' },
        urls: [],
        meta: [],
        url: { kind: 'Url', uri: '' },
      };
      const team = new model.Team(json);
      assert.strictEqual(team.name, 'TeamA');
      assert.strictEqual(team.email, 'team@test.com');
      assert.strictEqual(team.domain, 'test.com');
      assert.strictEqual(team.invitationCounts, 5);
      assert.deepStrictEqual(team.roles, ['admin']);
    });
  });

  describe('round-trip (toJson → fromJson)', () => {
    it('should round-trip Pair', () => {
      const original = new model.Pair();
      original.key = 'testKey';
      original.value = 'testValue';
      const copy = new model.Pair(original.toJson());
      assert.strictEqual(copy.key, original.key);
      assert.strictEqual(copy.value, original.value);
    });

    it('should round-trip Project', () => {
      const original = new model.Project();
      original.name = 'RoundTripProject';
      original.description = 'testing round trip';
      original.isPublic = false;
      original.tags = ['a', 'b'];
      original.acl.owner = 'owner1';

      const copy = new model.Project(original.toJson());
      assert.strictEqual(copy.name, 'RoundTripProject');
      assert.strictEqual(copy.description, 'testing round trip');
      assert.strictEqual(copy.isPublic, false);
      assert.deepStrictEqual(copy.tags, ['a', 'b']);
      assert.strictEqual(copy.acl.owner, 'owner1');
    });

    it('should round-trip Team with nested objects', () => {
      const original = new model.Team();
      original.name = 'RoundTripTeam';
      original.email = 'rt@test.com';
      original.acl.owner = 'teamOwner';
      original.roles = ['user', 'admin'];

      const json = original.toJson();
      const copy = new model.Team(json);
      assert.strictEqual(copy.name, 'RoundTripTeam');
      assert.strictEqual(copy.email, 'rt@test.com');
      assert.strictEqual(copy.acl.owner, 'teamOwner');
      assert.deepStrictEqual(copy.roles, ['user', 'admin']);
    });

    it('should round-trip Acl with Ace list', () => {
      const original = new model.Acl();
      original.owner = 'testOwner';
      const ace = new model.Ace();
      const principal = new model.Principal();
      principal.principalId = 'pid1';
      ace.principals = [principal];
      original.aces = [ace];

      const copy = new model.Acl(original.toJson());
      assert.strictEqual(copy.owner, 'testOwner');
      assert.strictEqual(copy.aces.length, 1);
      assert.strictEqual(copy.aces[0].principals.length, 1);
      assert.strictEqual(copy.aces[0].principals[0].principalId, 'pid1');
    });
  });

  describe('createFromJson (polymorphic factory)', () => {
    it('should create Project via DocumentBase.createFromJson', () => {
      const json = {
        kind: 'Project',
        id: 'p1',
        rev: '',
        name: 'FactoryProject',
        description: '',
        isDeleted: false,
        isPublic: true,
        version: '',
        tags: [],
        acl: { kind: 'Acl', owner: '', aces: [] },
        createdDate: { kind: 'Date', value: '' },
        lastModifiedDate: { kind: 'Date', value: '' },
        urls: [],
        meta: [],
        url: { kind: 'Url', uri: '' },
      };
      const doc = base.DocumentBase.createFromJson(json);
      assert.ok(doc instanceof base.ProjectBase);
      assert.strictEqual(doc.name, 'FactoryProject');
    });

    it('should create Team via UserBase.createFromJson', () => {
      const json = {
        kind: 'Team',
        id: 't1',
        rev: '',
        name: 'FactoryTeam',
        email: '',
        isValidated: true,
        isDeleted: false,
        isPublic: true,
        domain: '',
        description: '',
        version: '',
        roles: [],
        invitedByUsername: '',
        invitationCounts: 0,
        maxInvitation: 0,
        tags: [],
        acl: { kind: 'Acl', owner: '', aces: [] },
        teamAcl: { kind: 'Acl', owner: '', aces: [] },
        billingInfo: { kind: 'BillingInfo' },
        createdDate: { kind: 'Date', value: '' },
        lastModifiedDate: { kind: 'Date', value: '' },
        urls: [],
        meta: [],
        url: { kind: 'Url', uri: '' },
      };
      const user = base.UserBase.createFromJson(json);
      assert.ok(user instanceof base.TeamBase);
      assert.strictEqual((user as any).name, 'FactoryTeam');
    });

    it('should throw on unknown kind', () => {
      assert.throws(
        () => base.PairBase.createFromJson({ kind: 'InvalidKind' }),
        /bad kind/
      );
    });

    it('should create correct class via registry', () => {
      const json = { kind: 'Pair', key: 'k', value: 'v' };
      const result = base.PairBase.createFromJson(json);
      assert.ok(result instanceof model.Pair);
      assert.strictEqual((result as any).key, 'k');
    });
  });

  describe('subKind handling', () => {
    it('should set subKind when kind differs from class kind', () => {
      const json = {
        kind: 'Team',
        subKind: null,
        id: '',
        rev: '',
        name: '',
        email: '',
        isValidated: true,
        isDeleted: false,
        isPublic: true,
        domain: '',
        description: '',
        version: '',
        roles: [],
        invitedByUsername: '',
        invitationCounts: 0,
        maxInvitation: 0,
        tags: [],
        acl: { kind: 'Acl', owner: '', aces: [] },
        teamAcl: { kind: 'Acl', owner: '', aces: [] },
        billingInfo: { kind: 'BillingInfo' },
        createdDate: { kind: 'Date', value: '' },
        lastModifiedDate: { kind: 'Date', value: '' },
        urls: [],
        meta: [],
        url: { kind: 'Url', uri: '' },
      };
      const team = new model.Team(json);
      // subKind should be null when kind matches Team_CLASS
      assert.strictEqual(team.subKind, null);
    });

    it('should preserve subKind in toJson', () => {
      const team = new model.Team();
      team.subKind = 'CustomSubKind';
      const json = team.toJson();
      assert.strictEqual(json['subKind'], 'CustomSubKind');
    });

    it('should omit subKind from toJson when same as kind', () => {
      const team = new model.Team();
      team.subKind = null;
      const json = team.toJson();
      assert.strictEqual(json['subKind'], undefined);
    });
  });

  describe('vocabulary constants', () => {
    it('should define KIND and SUBKIND', () => {
      assert.strictEqual(Vocabulary.KIND, 'kind');
      assert.strictEqual(Vocabulary.SUBKIND, 'subKind');
    });

    it('should define class constants', () => {
      assert.strictEqual(Vocabulary.Project_CLASS, 'Project');
      assert.strictEqual(Vocabulary.Team_CLASS, 'Team');
      assert.strictEqual(Vocabulary.User_CLASS, 'User');
      assert.strictEqual(Vocabulary.Pair_CLASS, 'Pair');
      assert.strictEqual(Vocabulary.Acl_CLASS, 'Acl');
      assert.strictEqual(Vocabulary.Ace_CLASS, 'Ace');
      assert.strictEqual(Vocabulary.Document_CLASS, 'Document');
    });

    it('should define property constants', () => {
      assert.strictEqual(Vocabulary.name_DP, 'name');
      assert.strictEqual(Vocabulary.description_DP, 'description');
      assert.strictEqual(Vocabulary.id_DP, 'id');
      assert.strictEqual(Vocabulary.rev_DP, 'rev');
      assert.strictEqual(Vocabulary.isDeleted_DP, 'isDeleted');
      assert.strictEqual(Vocabulary.owner_DP, 'owner');
      assert.strictEqual(Vocabulary.key_DP, 'key');
      assert.strictEqual(Vocabulary.value_DP, 'value');
    });
  });

  describe('class registry', () => {
    it('should create objects via createFromRegistry', () => {
      const obj = base.createFromRegistry('Pair', undefined);
      assert.ok(obj instanceof model.Pair);
    });

    it('should throw for unknown kind', () => {
      assert.throws(
        () => base.createFromRegistry('DoesNotExist', undefined),
        /Unknown kind/
      );
    });

    it('should create objects with json via registry', () => {
      const obj = base.createFromRegistry('Pair', {
        kind: 'Pair',
        key: 'hello',
        value: 'world',
      });
      assert.strictEqual((obj as any).key, 'hello');
      assert.strictEqual((obj as any).value, 'world');
    });
  });

  describe('inheritance chain', () => {
    it('Project should be instanceof ProjectBase', () => {
      const p = new model.Project();
      assert.ok(p instanceof base.ProjectBase);
    });

    it('Project should be instanceof DocumentBase', () => {
      const p = new model.Project();
      assert.ok(p instanceof base.DocumentBase);
    });

    it('Project should be instanceof PersistentObjectBase', () => {
      const p = new model.Project();
      assert.ok(p instanceof base.PersistentObjectBase);
    });

    it('Project should be instanceof IdObjectBase', () => {
      const p = new model.Project();
      assert.ok(p instanceof base.IdObjectBase);
    });

    it('Project should be instanceof SciObjectBase', () => {
      const p = new model.Project();
      assert.ok(p instanceof base.SciObjectBase);
    });

    it('Team should be instanceof UserBase', () => {
      const t = new model.Team();
      assert.ok(t instanceof base.UserBase);
    });

    it('Team should be instanceof DocumentBase', () => {
      const t = new model.Team();
      assert.ok(t instanceof base.DocumentBase);
    });
  });
});
