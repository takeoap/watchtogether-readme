# Watch Together Cinema for Apple Vision Pro

Watch Together Cinema is an independent video player for visionOS 26 and later. Two people can watch the same movie over SharePlay. Either viewer can pause, resume or seek while choosing their own seat, room and volume.

[Privacy policy](PRIVACY.md) · [Ask a question or report a problem](https://github.com/takeoap/watchtogether-readme/issues/new)

![Preview of the Maldives Villa environment showing Orbit at sunset](assets/Maldives.webp)

## Try a movie night

1. Open **Play Orbit** on one Vision Pro. The included film works without a Plex account.
2. Choose **SharePlay** to invite the second viewer nearby or over FaceTime. Use the same app build on both headsets.
3. Choose **I’m ready** on both headsets. After the countdown, pause on one headset and compare the clocks.

For your own movies, both viewers need access to the same Plex library or matching copies of a compatible video from Files or an SMB drive. SharePlay coordinates the players. Each headset opens its own stream.

## Support

Open **Help & feedback** in the app for setup guidance or Plex diagnostics. Beta testers can send feedback privately through TestFlight.

GitHub issues are public, so anyone can read them. Leave out personal information, sign-in codes, tokens, server addresses, file paths and diagnostic logs.

## FFmpeg source

The app uses [FFmpeg](https://ffmpeg.org) under the GNU LGPL version 2.1 or later. Each [release](https://github.com/takeoap/watchtogether-readme/releases) here matches one build of the app. Its zip holds the FFmpeg source, the build script with every change, and the files to link the app again with your own version of FFmpeg.

This repository contains the website and public demo materials. Watch Together Cinema is independent of Apple and Plex.
