# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Developers who work with AI coding tools such as Claude Code, often in a terminal or an editor (Zed, VS Code). They arrive to find out what Glider is and to download it for their machine. Two jobs Glider does for them many times a day: speak a prompt instead of typing it, and listen to the AI's long replies instead of reading them.

## Product Purpose

The Glider website explains what the Glider desktop app is and gets the visitor to download the right build for their computer. Success is a developer who understands the shortcuts within one screen and leaves with the correct installer.

Glider itself is a free, open-source desktop app (macOS, Windows, Linux) with global shortcuts that work in any app: hold one and talk to type where the cursor is (Dictation); select text and press another to hear a natural voice read it, up to 3x (Read Aloud); select text and press a third to polish it, turn it into a prompt, humanize it or fix grammar (Rewrite).

## Positioning

Both directions of voice in one app, plus rewriting, with every model running locally on the user's computer. No account, no subscription, nothing uploaded. Free and MIT licensed.

## Operating Context

- Visitors compare it against cloud dictation apps and built-in OS dictation.
- Day-to-day Glider use happens through shortcuts and a small floating overlay pill; the main window is opened occasionally.
- Default shortcuts (Glider README): macOS fn to dictate, Control Option (⌃ ⌥) to read aloud, Option 1 to 4 to rewrite, Option 0 to see changes. Windows: Right Ctrl, Ctrl Win, Alt 1 to 4, Alt 0. Linux: Ctrl Alt Space, Ctrl Alt R, Alt 1 to 4, Alt 0. Esc cancels everywhere. All changeable in Settings.
- Downloads come from GitHub Releases (https://github.com/VivekGits7/Glider/releases/latest): `Glider_<version>_aarch64.dmg` (Apple silicon, M1 or newer), `Glider_<version>_x64.dmg` (Intel Mac), `Glider_<version>_x64-setup.exe` (Windows). Linux builds from source (BUILD.md). The website reads the latest published release from GitHub. Builds are not signed by Apple or Microsoft yet; first launch needs Open Anyway (macOS) or More info, Run anyway (Windows).

## Capabilities and Constraints

- Dictation, Read Aloud and Rewrite must all be promoted as equals on the site (confirmed with Vivek, 2026-12-01).
- Models run on the user's GPU (Metal on Mac, Vulkan on Windows and Linux). Speech-to-text: Whisper, Parakeet, Moonshine, SenseVoice, Qwen3 ASR and more. Voices: Kokoro, Kitten, Piper (including Hindi). Rewrite LLMs: Qwen3, Gemma 3, Llama 3.2. Optional online rewrite provider with the user's own key.
- Glider goes online only to download chosen models and check for updates.
- History and Insights (time saved, apps, streak) computed locally.
- Built on Handy (MIT) by CJ Pais.

## Brand Commitments

- Name: Glider. Logo: thin-line violet mic mark; app icon is the mic on a black tile (dark) or white tile (light). Sources in the Glider repo `src-tauri/icons/{dark,light}/logo.svg`.
- Glider violet #8b5cf6 (dark) / #7c4dea (light), taken from the icon's mic.
- Source: https://github.com/VivekGits7/Glider

## Evidence on Hand

- Real app screenshots: Glider repo `docs/screenshots/*.webp` (Home, Dictation, Read Aloud, Rewrite, Insights, Models, Windows, setup steps) and `try-it-setup.gif`.
- No testimonials, user counts, download counts or benchmarks exist. Do not invent any.

## Product Principles

1. The shortcuts are the product; show them working, not described.
2. Local and private by default, and say so plainly.
3. Dictation, Read Aloud and Rewrite appear as equals.
4. Getting the right installer takes one click and no guesswork.
5. Should feel like a carefully made developer tool: not a generic AI SaaS template, not corporate, not playful (Vivek, 2026-12-01).
