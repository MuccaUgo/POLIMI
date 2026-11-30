const assert = require("node:assert/strict");
const test = require("node:test");
const path = require("node:path");
const load = name => require(path.join(__dirname, "..", name + ".js"));
global.window = globalThis;
global.QuestWorld = load("world");
const L = load("logic");
load("office-data");
const O = load("office-logic");
load("office-analysis");
const study = load("office-study");
const exam = load("office-exam");
load("office-planning");
load("office-indicators");
load("office-consolidation");
const codex = load("office-codex");
load("office-variety");

const career = O.newCareer();
career.activity = "fa";
career.queue = O.planDay(career, L.rng(27)).jobs;
study.studyOf(career, "fa").level = 2;
const saved = JSON.stringify(O.normalizeCareer(career));
const existingTopics = codex.TOPICS.length;
const existingQuestions = study.MCQ.length;
const existingMocks = exam.FA3.length;
load("office-course");

test("later course topics appear at the existing desk, use the normal grader and have searchable definitions", () => {
  const topics = codex.TOPICS.slice(existingTopics);
  const added = study.MCQ.slice(existingQuestions);
  const r = L.rng(28);
  assert.equal(topics.length, 9);
  assert.equal(added.length, 28);
  for (const [topic, , question, answers] of added) {
    assert.ok(topics.includes(topic));
    assert.equal(new Set(answers.map(([label]) => label)).size, 4, question);
    assert.equal(answers.filter(([, right]) => right).length, 1, question);
    for (const [, , feedback] of answers) assert.ok(feedback.length > 5);
  }
  for (const level of [1, 2, 3]) {
    const s = O.newCareer();
    study.studyOf(s, "fa").level = level;
    const seen = new Set();
    for (let i = 0; i < 500; i++) {
      const job = study.studyJob(s, "fa", r);
      if (!topics.includes(job.docKind)) continue;
      seen.add(job.docKind);
      assert.ok(added.some(([topic, min, q]) => topic === job.docKind && min <= level && q === job.question));
      for (const option of job.options) assert.equal(O.grade(job, option).ok, option.correct);
    }
    assert.deepEqual(seen, new Set(topics));
  }
  for (const name of topics) assert.ok(codex.search(name).some(([group]) => group === name));
});

test("extended mocks still contain eight gradable questions and a saved day survives the content update", () => {
  const r = L.rng(42);
  const topics = new Set(exam.FA3.slice(existingMocks).map(f => f(r).pattern));
  const seen = new Set();
  for (let i = 0; i < 80; i++) {
    const mock = exam.mockExam(r, career);
    assert.equal(mock.length, 8);
    for (const job of mock) {
      if (topics.has(job.pattern)) seen.add(job.pattern);
      assert.ok(O.grade(job, job.options.find(o => o.correct)).ok);
    }
  }
  assert.deepEqual(seen, topics);
  assert.deepEqual(O.normalizeCareer(JSON.parse(saved)), JSON.parse(saved));
});
