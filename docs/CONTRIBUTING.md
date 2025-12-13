# Contributing to TubeGrab

Thank you for your interest in contributing to TubeGrab! We welcome contributions from developers of all skill levels. This guide will help you get started with contributing to the project.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Contribution Guidelines](#contribution-guidelines)
- [Submitting Changes](#submitting-changes)
- [Code Review Process](#code-review-process)
- [Community Guidelines](#community-guidelines)

## 🤝 Code of Conduct

This project follows a code of conduct to ensure a welcoming environment for all contributors. By participating, you agree to:

- **Be respectful** and inclusive in all interactions
- **Focus on constructive feedback** and solutions
- **Accept responsibility** for mistakes and learn from them
- **Show empathy** towards other community members
- **Help create a positive environment** for everyone

## 🚀 Getting Started

### Prerequisites

Before contributing, ensure you have:

- **Development Environment**: Set up according to our [Setup Guide](../getting-started/SETUP.md)
- **GitHub Account**: For creating issues and pull requests
- **Basic Knowledge**: React, TypeScript, and Rust fundamentals

### First Contributions

If you're new to open source or TubeGrab:

1. **Start Small**: Look for issues labeled `good first issue` or `beginner-friendly`
2. **Ask Questions**: Don't hesitate to ask for help in GitHub Discussions
3. **Learn by Doing**: Read the codebase and existing pull requests
4. **Test Locally**: Always test your changes before submitting

## 🔄 Development Workflow

### 1. Choose an Issue

- **Browse Issues**: Check [GitHub Issues](https://github.com/mralaminahamed/tubegrab/issues) for open tasks
- **Create Issues**: If you find a bug or have a feature idea, create a new issue
- **Claim Issues**: Comment on issues you'd like to work on

### 2. Set Up Development Environment

```bash
# Fork and clone the repository
git clone https://github.com/your-username/tubegrab.git
cd tubegrab

# Install dependencies
yarn install

# Start development
yarn tauri:dev
```

### 3. Create a Feature Branch

```bash
# Create and switch to a new branch
git checkout -b feature/your-feature-name

# Or for bug fixes
git checkout -b fix/issue-description
```

### 4. Make Changes

- **Follow Code Standards**: Use the existing code style and patterns
- **Write Tests**: Add tests for new functionality
- **Update Documentation**: Keep docs in sync with code changes
- **Test Thoroughly**: Verify your changes work as expected

### 5. Commit Changes

```bash
# Stage your changes
git add .

# Commit with conventional format
git commit -m "feat: add amazing new feature

- Add feature description
- Explain implementation details
- Mention any breaking changes"
```

### 6. Create Pull Request

```bash
# Push your branch
git push origin feature/your-feature-name

# Create PR on GitHub
# Fill out the PR template completely
```

## 📝 Contribution Guidelines

### Code Standards

#### TypeScript/React Guidelines

- **Strict Typing**: Use TypeScript interfaces, avoid `any` types
- **Functional Components**: Use functional components with hooks
- **Custom Hooks**: Extract reusable logic into custom hooks
- **Error Boundaries**: Handle errors gracefully
- **Accessibility**: Follow WCAG guidelines

#### Rust Guidelines

- **Error Handling**: Use `Result<T, E>` for error-prone operations
- **Documentation**: Document public APIs with `///` comments
- **Testing**: Write unit tests for business logic
- **Performance**: Consider memory usage and performance

#### General Guidelines

- **Consistent Naming**: Use camelCase for variables, PascalCase for components
- **Clear Comments**: Comment complex logic, not obvious code
- **Small Functions**: Keep functions focused and testable
- **DRY Principle**: Don't repeat yourself

### Commit Message Format

We use [Conventional Commits](https://conventionalcommits.org/):

```
type(scope): description

[optional body]

[optional footer]
```

**Types:**

- `feat`: New features
- `fix`: Bug fixes
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

**Examples:**

```
feat: add playlist download support
fix(ui): resolve sidebar width inconsistency
docs: update user guide for new features
```

### Testing Requirements

#### Frontend Tests

- **Unit Tests**: Test individual functions and hooks
- **Component Tests**: Test component behavior and rendering
- **Integration Tests**: Test component interactions

#### Backend Tests

- **Unit Tests**: Test Rust functions and utilities
- **Integration Tests**: Test Tauri commands and file operations

### Documentation Requirements

- **Code Comments**: Document complex logic and APIs
- **README Updates**: Update documentation for new features
- **Changelog**: Document breaking changes and new features

## 🔍 Submitting Changes

### Pull Request Template

When creating a PR, fill out the template completely:

```markdown
## Description

Brief description of the changes

## Type of Change

- [ ] Bug fix (non-breaking change)
- [ ] New feature (non-breaking change)
- [ ] Breaking change
- [ ] Documentation update

## Testing

- [ ] Unit tests added/updated
- [ ] Integration tests added/updated
- [ ] Manual testing completed
- [ ] All tests pass

## Screenshots (if applicable)

Add screenshots of UI changes

## Checklist

- [ ] Code follows project standards
- [ ] Documentation updated
- [ ] Tests added/updated
- [ ] No breaking changes
- [ ] Ready for review
```

### Branch Naming

Use descriptive branch names:

```
feature/add-playlist-support
fix/sidebar-width-issue
docs/update-contributing-guide
refactor/cleanup-unused-code
```

## 👀 Code Review Process

### Review Checklist

**For Reviewers:**

- [ ] Code follows project standards
- [ ] Tests are adequate and passing
- [ ] Documentation is updated
- [ ] No security vulnerabilities
- [ ] Performance impact considered
- [ ] Breaking changes are documented

**For Contributors:**

- [ ] Address all review comments
- [ ] Update tests if requested
- [ ] Update documentation if requested
- [ ] Rebase on main branch if needed
- [ ] Ensure CI checks pass

### Review Process

1. **Automated Checks**: CI runs linting, tests, and builds
2. **Peer Review**: At least one maintainer reviews the code
3. **Approval**: PR is approved or changes requested
4. **Merge**: Approved PRs are merged by maintainers

## 🎯 Types of Contributions

### Code Contributions

- **Bug Fixes**: Fix reported issues
- **Features**: Implement new functionality
- **Refactoring**: Improve code quality
- **Performance**: Optimize slow operations

### Non-Code Contributions

- **Documentation**: Write or improve docs
- **Testing**: Add or improve test coverage
- **Design**: UI/UX improvements
- **Translation**: Add language support
- **Triage**: Help organize issues

### Maintenance Tasks

- **Dependencies**: Update packages and dependencies
- **CI/CD**: Improve build and deployment processes
- **Tooling**: Add development tools and scripts

## 🌟 Recognition

Contributors are recognized through:

- **GitHub Contributors**: Listed in repository contributors
- **Changelog**: Mentioned in release notes
- **Issues/PRs**: Tagged with contributor labels
- **Community**: Featured in community updates

## 📞 Getting Help

### Communication Channels

- **GitHub Issues**: For bugs and feature requests
- **GitHub Discussions**: For questions and general discussion
- **Pull Request Comments**: For code-specific discussions

### Asking for Help

When asking for help:

1. **Search First**: Check existing issues and documentation
2. **Be Specific**: Include error messages, code snippets, and steps to reproduce
3. **Provide Context**: Explain what you're trying to achieve
4. **Share Your Work**: Link to your branch or fork

### Mentorship

We offer mentorship for new contributors:

- **Pair Programming**: Work with experienced developers
- **Code Reviews**: Get feedback on your work
- **Learning Resources**: Access to tutorials and guides

## 🚫 What Not to Do

### Avoid These Common Mistakes

- **Large PRs**: Keep changes focused and reviewable
- **Breaking Changes**: Discuss major changes first
- **Ignoring Tests**: Always write and run tests
- **Poor Documentation**: Document your changes
- **Ignoring Feedback**: Address review comments constructively

### Security Considerations

- **Never commit secrets** or sensitive information
- **Validate inputs** to prevent security vulnerabilities
- **Follow security best practices** for both frontend and backend
- **Report security issues** privately to maintainers

## 🎉 Recognition & Rewards

### Contributor Tiers

- **First-time Contributor**: Welcome badge and shoutout
- **Regular Contributor**: Access to contributor-only channels
- **Core Contributor**: Decision-making privileges
- **Maintainer**: Full project access and responsibilities

### Rewards

- **GitHub Recognition**: Listed as a contributor
- **Swag**: Stickers, t-shirts for major contributors
- **Speaking Opportunities**: Present at meetups or conferences
- **Career Development**: Letters of recommendation

## 📚 Additional Resources

### Learning Resources

- **[React Documentation](https://react.dev/)**: Official React docs
- **[TypeScript Handbook](https://typescriptlang.org/docs/)**: TypeScript reference
- **[Tauri Guide](https://tauri.app/v1/guides/)**: Desktop app development
- **[Rust Book](https://doc.rust-lang.org/book/)**: Learn Rust programming

### Community Resources

- **GitHub Discussions**: Community forum
- **Discord Server**: Real-time chat (coming soon)
- **Blog**: Development updates and tutorials
- **Newsletter**: Monthly project updates

---

**Ready to contribute?** Start by checking our [GitHub Issues](https://github.com/mralaminahamed/tubegrab/issues) for tasks you can help with!

_Last updated: December 2025_
