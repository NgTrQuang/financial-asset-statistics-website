# Documentation Rules

This file defines the rules for creating and maintaining documentation in this project.

The goal is to make documentation:

- easy to navigate
- consistent
- understandable for developers and AI agents
- maintainable as the project grows

Documentation must follow the structure and rules described below.

---

# 1. Documentation Philosophy

Documentation in this project follows these principles:

1. Documentation is part of the codebase.
2. Every important system component must be documented.
3. Documentation must be structured in small, focused files.
4. Each file should have a single responsibility.
5. Documentation should help both humans and AI understand the system.

---

# 2. Documentation Structure

All documentation must be placed inside the `docs` directory.

Example structure:

docs/

project/
System overview and architecture

modules/
Documentation for each system module

api/
API endpoints and contracts

database/
Database schema and design

deployment/
Deployment instructions

roadmap/
Development roadmap

changelog/
History of changes

versions/
Snapshots of released versions

user-guide/
End-user documentation

---

# 3. Folder Purposes

## project

Contains high level system description.

Files:

overview.md  
Project goals and system modules.

architecture.md  
System architecture and technology stack.

---

## modules

Contains documentation for each system module.

Example:

modules/product/  
modules/blog/  
modules/payment/  
modules/order/

Each module must explain:

- purpose
- main features
- data model
- main flows

---

## api

Contains API documentation.

Example:

endpoints.md

Must describe:

- API routes
- request parameters
- responses
- authentication

---

## database

Contains database design documentation.

Example:

schema.md

Must describe:

- tables
- relationships
- indexes
- key constraints

---

## deployment

Contains instructions for deploying the system.

Example:

deployment.md

Includes:

- required services
- docker setup
- environment configuration

---

## roadmap

Contains the development plan.

Example:

roadmap.md

Includes:

- development phases
- upcoming features

---

## changelog

Tracks changes between versions.

Example:

CHANGELOG.md

Format example:

v1.2.0
- add payment module
- improve product search

---

## versions

Contains snapshots of each released version.

Example:

versions/v1.0.0/
versions/v1.1.0/

Each version folder contains:

SNAPSHOT.md

The snapshot describes:

- system architecture
- features
- API
- database
- deployment

This allows the system to be restored to that version.

---

## user-guide

Documentation for end users.

Includes guides such as:

- customer usage
- admin dashboard usage

This documentation should not contain technical implementation details.

---

# 4. File Design Rules

Each documentation file should follow these rules:

1. One topic per file
2. Clear title
3. Structured sections
4. Avoid mixing unrelated topics

Bad example:

architecture + deployment in the same file

Good example:

architecture.md  
deployment.md

---

# 5. When to Create New Files

A new documentation file should be created when:

- a file becomes larger than ~1000 lines
- a new system module is introduced
- a new external service is integrated
- the system architecture changes

---

# 6. Version Documentation

When a new release is created:

1. create a new folder inside `docs/versions`
2. name it using semantic versioning

Example:

v1.0.0  
v1.1.0  
v1.2.0

Each version must contain a `SNAPSHOT.md` describing the state of the system.

---

# 7. Writing Style

Documentation should follow these guidelines:

- clear
- concise
- structured
- easy for AI parsing

Avoid:

- long paragraphs
- unclear descriptions

Prefer:

- bullet points
- section headings
- simple language

---

# 8. AI Readability

Documentation should be written so that AI agents can understand the project structure.

Therefore:

- avoid ambiguous naming
- use consistent terminology
- describe system modules clearly
- keep structure predictable

---

# 9. Documentation Maintenance

Documentation must be updated when:

- a new module is added
- the database schema changes
- API endpoints change
- deployment process changes

Documentation should evolve together with the system.

---

# End of Documentation Rules