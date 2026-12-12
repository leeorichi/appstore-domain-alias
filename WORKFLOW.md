<!-- study-mode: true -->

## Hà Văn Long Landing: source and release workflow

The PUBLIC https://github.com/leeorichi/appstore-domain-alias repository serves havanlong.cv as an independent landing, not an AppStore mirror. Preserve site/CNAME and site-role.json. No build dependency is needed; Pages deploys site/. Run node --test tests/engine.test.mjs and the documented browser smoke environment after functional changes. Markdown-only changes do not alter site artifacts.

## Upstore checklist

Review actual source changes and update DESIGN_SYSTEM.md and docs/features. Run checks appropriate to code changes; documentation-only updates need link/structure verification, not an APK rebuild. For app releases verify package/version/signature/SHA, push private source, then publish versioned/latest artifacts and JSON in the public AppStore. Preserve the immediate previous release and favorite Archive APKs. Report device-test gaps honestly.

## Shared system rules

See https://github.com/leeorichi/app-store/blob/main/docs/SYSTEM_WORKFLOW.md. New authored Android work uses Download/leeorichi/<app-name>/download and build; sensitive data stays private. An app can provision shared folders only after first launch and required Android permissions. Documentation of an older implementation is not evidence that its storage has already migrated.
