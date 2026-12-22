# Publishing a new version

Everything lives on `main`. Anthropic's plugin directory reads another branch, `directory`, which holds only the content of `plugin/`. Its portal checks the whole branch it follows, and it refuses scripts from a publisher who is not verified. The practice site and the build script are on `main`, so `main` cannot be used.

Never edit `directory` by hand. It is made from `main`:

1. Raise `version` in `plugin/.claude-plugin/plugin.json`, then merge to `main`.
2. From an up-to-date `main`, check and build the downloads:

   ```bash
   python3 scripts/build.py
   ```

3. Publish them, with the same number as in `plugin.json`:

   ```bash
   gh release create v0.0.0 dist/*.zip --title "Three Lights 0.0.0" --notes "What changed"
   ```

4. Update the branch the directory follows. It picks up the change by itself:

   ```bash
   git subtree split --prefix=plugin -b directory
   git push origin directory
   ```
