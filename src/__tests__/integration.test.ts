import { describe, it, before, after } from 'node:test';
import * as assert from 'node:assert/strict';
import { TercenClient } from '../client/factory.js';
import * as model from '../model/impl.js';
import * as base from '../model/base.js';

const SERVICE_URI = process.env.TERCEN_URI ?? 'http://127.0.0.1:5400';
const USERNAME = process.env.TERCEN_USERNAME ?? 'admin';
const PASSWORD = process.env.TERCEN_PASSWORD ?? 'admin';

describe('Integration: connect', () => {
  it('should connect to Tercen and return a UserSession', async () => {
    const client = new TercenClient(SERVICE_URI);
    const session = await client.userService.connect(USERNAME, PASSWORD);
    assert.ok(session != null);
    assert.ok(session.token != null);
    assert.ok(session.token.token.length > 0);
    assert.ok(session.user != null);
    assert.strictEqual(session.user.name, USERNAME);
  });
});

describe('Integration: user service', () => {
  let client: TercenClient;

  before(async () => {
    client = new TercenClient(SERVICE_URI);
    await client.userService.connect(USERNAME, PASSWORD);
  });

  it('should list users by id', async () => {
    const users = await client.userService.list([USERNAME]);
    assert.ok(users != null);
    assert.strictEqual(users.length, 1);
    assert.strictEqual(users[0].name, USERNAME);
  });

  it('should get user by id', async () => {
    const user = await client.userService.get(USERNAME);
    assert.ok(user != null);
    assert.strictEqual(user.name, USERNAME);
    assert.ok(user instanceof base.UserBase);
  });

  it('should find user by email', async () => {
    const user = await client.userService.get(USERNAME);
    const email = user.email;
    const users = await client.userService.findUserByEmail([email]);
    assert.ok(users != null);
    assert.strictEqual(users.length, 1);
    assert.strictEqual(users[0].email, email);
  });
});

describe('Integration: team service', () => {
  let client: TercenClient;
  let createdTeam: any = null;

  before(async () => {
    client = new TercenClient(SERVICE_URI);
    await client.userService.connect(USERNAME, PASSWORD);
  });

  after(async () => {
    if (createdTeam != null && createdTeam.id !== '') {
      try {
        await client.teamService.delete(createdTeam.id, createdTeam.rev);
      } catch {
        // ignore cleanup errors
      }
    }
  });

  it('should create and delete a team', async () => {
    const team = new model.Team();
    team.name = 'ts_test_team_' + Date.now();
    team.isDeleted = false;
    team.acl.owner = USERNAME;

    createdTeam = await client.teamService.create(team);
    assert.ok(createdTeam != null);
    assert.ok(createdTeam.id.length > 0);
    assert.strictEqual(createdTeam.name, team.name);
    assert.ok(createdTeam instanceof base.TeamBase);

    // Delete
    await client.teamService.delete(createdTeam.id, createdTeam.rev);
    createdTeam = null; // prevent double-delete in after()
  });

  it('should find teams by owner', async () => {
    const teams = await client.teamService.findTeamByOwner([USERNAME]);
    assert.ok(teams != null);
    assert.ok(Array.isArray(teams));
    // admin owns at least some teams
  });
});

describe('Integration: project service', () => {
  let client: TercenClient;
  let createdProject: any = null;

  before(async () => {
    client = new TercenClient(SERVICE_URI);
    await client.userService.connect(USERNAME, PASSWORD);
  });

  after(async () => {
    if (createdProject != null && createdProject.id !== '') {
      try {
        await client.projectService.delete(createdProject.id, createdProject.rev);
      } catch {
        // ignore cleanup errors
      }
    }
  });

  it('should create a project', async () => {
    const project = new model.Project();
    project.name = 'ts_test_project_' + Date.now();
    project.acl.owner = USERNAME;
    project.isDeleted = false;

    createdProject = await client.projectService.create(project);
    assert.ok(createdProject != null);
    assert.ok(createdProject.id.length > 0);
    assert.strictEqual(createdProject.name, project.name);
    assert.ok(createdProject instanceof base.ProjectBase);
  });

  it('should get a project by id', async () => {
    assert.ok(createdProject != null, 'create test must run first');
    const fetched = await client.projectService.get(createdProject.id);
    assert.ok(fetched != null);
    assert.strictEqual(fetched.id, createdProject.id);
    assert.strictEqual(fetched.name, createdProject.name);
  });

  it('should update a project', async () => {
    assert.ok(createdProject != null, 'create test must run first');
    const newName = 'ts_test_project_updated_' + Date.now();
    createdProject.name = newName;
    await client.projectService.update(createdProject);

    const fetched = await client.projectService.get(createdProject.id);
    assert.strictEqual(fetched.name, newName);
  });

  it('should find projects by team and isPublic', async () => {
    assert.ok(createdProject != null, 'create test must run first');
    const startKey = [createdProject.acl.owner, true, '9999'];
    const endKey = [createdProject.acl.owner, true, ''];
    const projects = await client.projectService.findByTeamAndIsPublicAndLastModifiedDate(
      startKey,
      endKey
    );
    assert.ok(projects != null);
    assert.ok(Array.isArray(projects));
    const found = projects.filter((p: any) => p.id === createdProject.id);
    assert.strictEqual(found.length, 1);
    assert.strictEqual(found[0].name, createdProject.name);
  });

  it('should delete a project', async () => {
    assert.ok(createdProject != null, 'create test must run first');
    await client.projectService.delete(createdProject.id, createdProject.rev);

    // Verify it's gone from search results
    const startKey = [createdProject.acl.owner, true, '9999'];
    const endKey = [createdProject.acl.owner, true, ''];
    const projects = await client.projectService.findByTeamAndIsPublicAndLastModifiedDate(
      startKey,
      endKey
    );
    const found = projects.filter((p: any) => p.id === createdProject.id);
    assert.strictEqual(found.length, 0);
    createdProject = null; // prevent double-delete in after()
  });
});

describe('Integration: token service', () => {
  let client: TercenClient;

  before(async () => {
    client = new TercenClient(SERVICE_URI);
    await client.userService.connect(USERNAME, PASSWORD);
  });

  it('should create a token', async () => {
    const token = await client.userService.createToken(USERNAME, 60);
    assert.ok(token != null);
    assert.ok(typeof token === 'string');
    assert.ok(token.length > 0);
  });

  it('should validate a valid token', async () => {
    const token = await client.userService.createToken(USERNAME, 60);
    const isValid = await client.userService.isTokenValid(token);
    assert.strictEqual(isValid, true);
  });
});

describe('Integration: list and polymorphism', () => {
  let client: TercenClient;
  let createdProject: any = null;

  before(async () => {
    client = new TercenClient(SERVICE_URI);
    await client.userService.connect(USERNAME, PASSWORD);

    const project = new model.Project();
    project.name = 'ts_test_list_' + Date.now();
    project.acl.owner = USERNAME;
    project.isDeleted = false;
    createdProject = await client.projectService.create(project);
  });

  after(async () => {
    if (createdProject != null && createdProject.id !== '') {
      try {
        await client.projectService.delete(createdProject.id, createdProject.rev);
      } catch {
        // ignore
      }
    }
  });

  it('should list multiple objects by ids', async () => {
    const projects = await client.projectService.list([createdProject.id]);
    assert.ok(projects != null);
    assert.strictEqual(projects.length, 1);
    assert.strictEqual(projects[0].id, createdProject.id);
    assert.ok(projects[0] instanceof base.ProjectBase);
  });

  it('should list users with correct types', async () => {
    const users = await client.userService.list([USERNAME]);
    assert.strictEqual(users.length, 1);
    assert.ok(users[0] instanceof base.UserBase);
    assert.strictEqual(users[0].name, USERNAME);
  });
});
