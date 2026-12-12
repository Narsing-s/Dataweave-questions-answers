# DataWeave Lab — Questions, Answers & 10,000 Examples

## 📌 About this repository

This repository is an open-source **MuleSoft DataWeave learning and practice platform** designed to help beginners, developers, interview candidates, and experienced MuleSoft engineers learn DataWeave through practical examples rather than theory alone.

It brings together a large structured question bank, readable curated Q&A, Easy/Medium/Advanced practice, interview-focused scenarios, output-prediction exercises, real-world transformation examples, and browser-based learning tools. The goal is to make DataWeave concepts easy to discover, understand, practice, and revise in one place.

### What you can use it for

- Learn DataWeave 2.x from fundamentals through advanced transformations.
- Practice arrays, objects, strings, numbers, dates, DateTime, functions, selectors, error handling, and more.
- Study practical nested-data and API transformation scenarios.
- Prepare for MuleSoft/DataWeave interviews and certification-style questions.
- Compare DataWeave input, transformation logic, and expected output.
- Identify common mistakes and understand why a transformation works.
- Browse the question bank through the repository's interactive learning site.
- Contribute new, genuinely distinct questions and corrections to the open-source project.

### Learning philosophy

The repository follows a **concept-first, example-driven, no-duplicate** approach. A new question should add a genuinely different concept, edge case, or practical scenario—not simply rename the same example. Existing material is preserved while new coverage is organized under the appropriate difficulty and topic.

A practical, self-contained learning library for MuleSoft DataWeave developers built around one workflow:

**Question → Input → DataWeave Answer → Expected Output → Explanation → Common Mistakes → Interview Tip**

## 🚀 What is included

The repository contains an ordered **10,000-record DataWeave practice bank**, with IDs `DW-00001` through `DW-10000`, plus separately maintained readable examples in Easy, Medium, and Advanced folders.

Each structured record contains:

- Question
- Difficulty
- Topic
- Input
- DataWeave 2.x answer
- Expected output
- Explanation
- Common mistakes / edge cases
- Interview tip

The 10,000-record bank is generated and structurally validated. Individual transformations should still be runtime-tested against the DataWeave/Mule runtime used in a real project. Hand-authored examples demonstrate the intended quality and learning style.

The curated `REAL-QA` bank is maintained separately so interview and learning questions remain readable, intentionally authored, and conceptually distinct.

## 🌍 Public launch & community

This project is prepared for public use as an open-source DataWeave learning platform.

- **Source and contributions:** GitHub
- **Interactive site:** Vercel or GitHub Pages
- **Live Blogger site:** https://mulenarsi-dataweave.blogspot.com/
- **Versioned distribution:** GitHub Releases
- **Community:** GitHub Issues/Discussions and developer communities

See [`docs/PUBLIC-LAUNCH.md`](./docs/PUBLIC-LAUNCH.md) for the complete publishing, Vercel deployment, contribution, and community-distribution plan.

- **Practice guide:** [`docs/DATAWEAVE-PRACTICE-MADE-EASY.md`](./docs/DATAWEAVE-PRACTICE-MADE-EASY.md) — a Medium-style, repository-first guide with solved DataWeave examples and a recommended Easy → Medium → Advanced learning path.

- **Blogger publishing:** [`blogger/README.md`](./blogger/README.md) — ready-to-paste public DataWeave Q&A widget for Blogger.

- **Article publishing:** [`articles/index.html`](./articles/index.html) — Blogger-style, shareable article pages automatically included in the GitHub Pages deployment. Add a new HTML article under `articles/`, update the index, and push to `main`.

### 🤝 Want to contribute?

Contributions are welcome, especially from MuleSoft and DataWeave developers who can bring real integration, interview, debugging, performance, and production experience.

**Recommended path:**

**Discussion → validated idea → Issue → Pull Request → review → merge → contributor recognition**

Use Discussions for questions, brainstorming, learning conversations, and new-topic proposals. Use Issues for confirmed bugs and scoped work. Use Pull Requests for concrete repository changes.

Good first contributions include:

- finding an incorrect expected output;
- reporting a duplicate or overlapping concept;
- improving an explanation or edge-case note;
- runtime-testing an existing example;
- improving documentation or navigation;
- proposing a genuinely missing DataWeave concept;
- improving the learning-site UI or validation tooling.

For new questions, **conceptual uniqueness is mandatory**. Renaming values, IDs, business nouns, numbers, ordering, or wording does not create a new concept.

Start here:

- [`CONTRIBUTING.md`](./CONTRIBUTING.md) — contribution rules and review standards
- [`SUPPORT.md`](./SUPPORT.md) — where to ask questions and report problems
- [`docs/CONTRIBUTOR-ROADMAP.md`](./docs/CONTRIBUTOR-ROADMAP.md) — beginner-to-maintainer contribution path
- [`docs/PUBLIC-LAUNCH.md`](./docs/PUBLIC-LAUNCH.md) — public distribution and launch strategy

### Deploy the interactive site on Vercel

The project is a browser-based static site and the practice assistant loads `dataset/questions-10000.json` directly in the browser, so a backend is not required for the core learning experience.

1. Open Vercel and choose **Add New → Project**.
2. Import `Narsing-s/Dataweave-questions-answers` from GitHub.
3. Keep the project root as the repository root.
4. For this static repository, no framework-specific build command is required unless Vercel detects one.
5. Deploy and verify `index.html`, `explorer.html`, `practice-bank.html`, and `assistant.html`.
6. After deployment, connect the GitHub repository so future pushes can trigger deployments.

Vercel's current workflow supports importing an existing Git repository from the project creation flow.

**Important:** the dataset is structurally validated, not universally runtime-certified. The public site must not describe all 10,000 examples as runtime-verified.

## 📘 Normal DataWeave Practice

[`REAL-QA/NORMAL-BASICS-001-020.md`](./REAL-QA/NORMAL-BASICS-001-020.md) adds **20 straightforward DataWeave questions and answers** for everyday practice. The set covers arithmetic, object mapping, selectors, filtering, conditionals, defaults, Boolean expressions, aggregation, dynamic keys, and reusable functions.

## ⭐ Critical Interview Bank

[`CRITICAL-INTERVIEW/DATAWEAVE-CRITICAL-60.md`](./CRITICAL-INTERVIEW/DATAWEAVE-CRITICAL-60.md) contains **60 curated critical questions**, deliberately mapped one-to-one to the complete 60-category plan. It focuses on interview-critical concepts, real MuleSoft usage, debugging, API transformations, performance, and output prediction without duplicating the larger practice banks.

### The 60-category coverage

1. DataWeave Fundamentals · 2. Variables and Expressions · 3. Strings · 4. Numbers · 5. Boolean Logic · 6. Arrays · 7. Objects · 8. `map` · 9. `mapObject` · 10. `filter` · 11. `filterObject` · 12. `reduce` · 13. `groupBy` · 14. `orderBy` · 15. `distinctBy` · 16. `pluck` · 17. `some` · 18. `every` · 19. `find` · 20. `findIndex` · 21. `flatten` · 22. `flatMap` · 23. `joinBy` · 24. `splitBy` · 25. `replace` · 26. Regular Expressions · 27. Dates · 28. DateTime · 29. Time · 30. Number Aggregation · 31. `if/else` · 32. `match` · 33. `default` · 34. Null Handling · 35. Type Coercion · 36. Functions · 37. Custom Functions · 38. Lambda Functions · 39. Variables and Scope · 40. Modules · 41. Selectors · 42. Conditional Selectors · 43. Dynamic Selectors · 44. XML Transformation · 45. JSON Transformation · 46. CSV Transformation · 47. Java/Java-like Data · 48. Error Handling · 49. Real-world API Transformations · 50. MuleSoft Interview Questions · 51. Scenario-based Questions · 52. Debugging Questions · 53. Output-prediction Questions · 54. Easy Coding Problems · 55. Medium Coding Problems · 56. Advanced Coding Problems · 57. Production-style Transformations · 58. Performance/Optimization · 59. DataWeave 2.x Interview Questions · 60. Certification-style Practice Questions.

## 🎓 DataWeave Academy Studio

The authenticated Explorer now links to a separate [Academy Studio](./academy.html). It adds a local-first DataWeave draft workspace, JSON payload validation, a simple visual field mapper that generates editable DataWeave drafts, browser-local snippets, and an eight-module learning path. Academy module progress and snippets stay in the current browser; they do not sync across devices.

**Runtime honesty:** the Studio does not compile or execute DataWeave. Validate generated transformations in a compatible MuleSoft/DataWeave runtime before using them in a project. See [the Academy roadmap](./docs/ACADEMY-ROADMAP.md) for the phased plan covering runtime isolation, adaptive learning, AI-provider integration, production labs, and community features.

## 🧪 Runtime Workbench and Production Labs

- [Runtime Workbench](./runtime-lab.html) prepares a DataWeave script and JSON input for execution with the official [DataWeave CLI](https://github.com/mulesoft/data-weave-cli). It exports the `.dwl` and payload files and generates OS-specific terminal commands. Execution happens locally on the learner's machine; the hosted static page does not execute native code.
- [Production Labs](./labs.html) provides realistic integration incident diagnosis exercises and a configurable transformation test matrix that can be exported as JSON.
- The official CLI is a separate local installation. Follow its release and installation instructions, and verify production mappings against the exact DataWeave version bundled with your Mule Runtime. The CLI's BSD-3-Clause license and current release assets are published in its official repository.
- These tools do not upload transformation code or payloads to a DataWeave Lab server. Do not use real customer data or secrets in public/demo environments.

**Execution status:** the Runtime Workbench generates local CLI commands; it is not a hosted execution service. The incident labs are learning simulations, and the test matrix is a checklist generator—not an MUnit runner.

## 🧠 DataWeave Intelligence Studio

[DataWeave Intelligence Studio](./intelligence.html) adds three browser-local engineering tools: a heuristic code reviewer for common risk patterns, a JSON sample schema drift detector, and a line-oriented transformation diff. The tools process pasted source and sample payloads locally and provide downloadable reports. They are not a DataWeave compiler, AST-aware semantic analyzer, schema registry, or runtime test harness; verify every transformation with the DataWeave CLI or the Mule Runtime version used by your application. No AI API, backend, paid service, or data upload is required.

## 🧰 Advanced Developer Workbench

[Advanced Workbench](./advanced-studio.html) adds three local-first engineering tools: a constrained visual mapping tracer for JSON payload paths and simple literals/defaults, a JSON-form OpenAPI/JSON Schema contract comparison tool, and an MUnit XML suite scaffold/test checklist generator. The mapping tracer is **not a DataWeave interpreter**; the contract tool does not parse YAML or full RAML and is not a complete OpenAPI validator; generated MUnit XML contains project-specific TODO placeholders and must be adapted and run against the target Mule/MUnit version. No code or payload is uploaded, and no paid service or dependency is required.

## 🌐 Interactive learning site

> **Security and data note:** Login and learning progress are browser-local demo features. They are not production authentication, do not sync across devices, and should not be used for sensitive information. See [Account Security](./docs/ACCOUNT-SECURITY.md) and the [Repository Review](./docs/REPOSITORY-REVIEW.md).

Open `index.html` for the account page, then continue to **Explorer** after authentication.

The browser-only learning account supports:

- Unique username per browser
- Unique email per browser
- Username + email + password required for login
- Duplicate account rejection
- Account deletion after credential verification
- Logout and session clearing
- No account creation during login

The account model is intentionally backend-free. It is suitable for a learning/demo site, not sensitive production authentication. See [`docs/ACCOUNT-SECURITY.md`](./docs/ACCOUNT-SECURITY.md).

### Practice Assistant

[`assistant.html`](./assistant.html) is a working, backend-free practice assistant. It loads the repository's local 10,000-question dataset in the browser and searches for the closest examples. It is intentionally transparent: it does not claim to be a remote generative AI service.
