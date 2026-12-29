# Contributing

Contributions to **SEO, AEO & GEO Audit Toolkit** are welcome!

## Ideas That Help Most
- New zero-dependency checks in `scripts/seo-audit.mjs` (e.g., Twitter Cards, `hreflang`, duplicate meta checks, heading hierarchy)
- Valid, copy-paste JSON-LD templates under `schemas/` (`Product`, `Service`, `HowTo`, `Article`, etc.)
- Practical checklist improvements under `checklists/`

## Before Opening a Pull Request
1. **Validate JSON-LD:** Ensure any `.jsonld` file parses cleanly as valid JSON and follows [schema.org](https://schema.org/) properties.
2. **Test the CLI:** Run `node scripts/seo-audit.mjs https://example.com` after modifying `scripts/seo-audit.mjs`.
3. **Keep it concise & factual:** Avoid bloated frameworks, fake placeholder claims, or unnecessary dependencies.
4. **Co-authoring credit:** Pair-programmed with someone? Add `Co-authored-by: Name <email>` to your commit message.

## License
By contributing, you agree that your contributions will be licensed under the repository's MIT License.
