import test from 'node:test';
import assert from 'node:assert/strict';
import { access } from 'node:fs/promises';
import { projects, projectCategories, skills } from '../src/data.js';

test('projects have unique titles and complete details', () => {
  assert.equal(new Set(projects.map(project => project.title)).size, projects.length);
  for (const project of projects) {
    assert.ok(project.categories.length);
    assert.equal(new Set(project.categories).size, project.categories.length);
    assert.ok(project.categories.every(category => projectCategories.includes(category)));
    assert.ok(project.description && project.tags.length && project.details.length);
    assert.equal(new URL(project.link).protocol, 'https:');
  }
});

test('project categories reflect cloud, full-stack, and backend work', () => {
  const hp = projects.find(project => project.title === 'HP Anyware for Windows 365');
  const inventory = projects.find(project => project.title === 'Inventory Management System');
  assert.deepEqual(hp.categories, ['Cloud', 'Full stack']);
  assert.deepEqual(inventory.categories, ['Backend']);
});

test('portfolio images and résumé are available', async () => {
  const files = [
    '../public/images/qd.jpg',
    '../public/files/Qi_Dang_Resume.pdf',
    ...projects.map(project => '../public/images/' + project.image)
  ];
  await Promise.all(files.map(file => access(new URL(file, import.meta.url))));
});

test('skill groups contain unique titles and items', () => {
  assert.equal(new Set(skills.map(skill => skill.title)).size, skills.length);
  for (const skill of skills) {
    assert.ok(skill.items.length);
    assert.equal(new Set(skill.items).size, skill.items.length);
  }
});
