# Watch Together privacy policy

Updated December 19, 2026

Watch Together is an independent video player for Apple Vision Pro. You can watch the included demos and open files without a Plex account. The developer does not operate a viewing history service, use advertising trackers or receive automatic playback reports from the app.

## Connecting to Plex

When you link Plex, the app contacts Plex over HTTPS to request a sign-in code, check authorization and discover your servers. Requests can include a random installation ID, the app name and version, device type, platform and your network address. A saved sign-in lets the app reconnect at launch. Plex Home profile selection requests your household roster and sends any required PIN to Plex. The app does not save the PIN.

The active Plex token is stored in this device’s Keychain. The app also remembers a local profile ID and your last server and library IDs to restore your selection. Switching profiles replaces the active sign-in. Use Sign out in the server menu to remove it. You can also revoke device access through Plex.

Your selected server receives authenticated requests for searches, library details, related movie suggestions, artwork and streams. Playback requests can include media and session IDs, quality, track choices and conversion settings. Server operators may log requests and see viewing activity. Plex and your server operator manage their own records.

## Plex watch progress

The app reads Continue Watching from Plex. Sending watch progress is off by default. Enable Update Plex watch progress in library settings or Movie options → Playback for your current Plex sign-in and profile. The app then sends the server the title ID, session, duration, playback state and position so you can resume on other devices. Plex may update watched status.

Turn the switch off to stop new updates. Signing out or switching profiles turns reporting off and cancels queued updates. To resume reporting after a profile change or an upgrade from 0.9.5 or earlier, enable it again. These actions cannot withdraw information already received by the server. Files and SMB playback do not send progress to Plex.

## Files, subtitles and photos

The app reads videos, subtitle files and panoramas you choose. The SMB browser matches SRT names from the folder listing. It retrieves subtitle content only when you choose a file. A file provider may download content or record access. The app holds imported subtitles and personal panoramas in memory for the relevant movie or room. It does not add these files to the shared session or save copies in play history.

To identify a movie from Files or SMB, the app calculates a fingerprint from the file size and samples of the video. This lets it recognize the same copy for playback settings, recovery and SharePlay without saving a path. A fingerprint can identify a matching copy.

## Network drives

Local Network access lets the app reach your Plex server and the SMB drives you specify. You can change this permission in visionOS Settings. An SMB server receives authentication requests, folder listings and requests to read your selected files. SMB 2 streams are unencrypted. Use a trusted network and a read-only account.

Save sign-in is off by default. If enabled, the app stores one drive connection, including server, share, username, domain and password, in this device’s Keychain. Close the movie, disconnect and choose Forget in the drive browser to remove the saved sign-in. Signing out of Plex leaves the drive sign-in intact.

## History and recovery on this headset

Play history keeps titles in memory until you quit. In Movie options → History, expand the lock row and enable Keep titles after quitting to save up to 100 recent titles, including filenames, sources, dates and play times. Turning this off removes the saved title list. Switching Plex profiles or signing out removes the previous profile’s local Plex entries. Other people using the headset may see Files and SMB history.

Save SMB positions on this headset is on by default. Up to 100 fingerprints and resume positions are stored separately from titles. Switch it off in the drive browser to stop saving and using positions and exclude SMB from recovery. Open Play history to remove individual entries, clear a source or clear all. Removing an SMB entry also clears its saved position. Removing local history leaves the original files and Plex account history unchanged.

Recover interrupted movies is on by default. One local snapshot holds a media ID or fingerprint, time, duration, viewing mode and a local profile ID for Plex. Recovery expires after 24 hours. Dismiss the offer, close or finish the movie, or turn off recovery in About & privacy to clear the snapshot.

Continue watching together is off by default. When enabled in Movie Night, the app keeps the last shared position and Plex media IDs or a file fingerprint on this headset. The record includes a local profile ID for Plex or an indication of whether the file came from SMB. It contains no viewer list, title or file path. You can review it in a new lobby. Checking a Plex offer requests the title from your server. Only choosing Propose sends the selection and position to the new group.

Turn off Continue watching together or choose Forget position to delete this record. Finishing the shared title or deleting the matching local history entry also removes it. Changing Plex profiles or signing out removes a Plex offer. Turning off SMB positions excludes SMB offers.

## Viewing preferences

Playback, volume, language, room and accessibility preferences stay in the app’s local settings until changed or cleared. Rename or delete named room setups in Favorites or Presets. Remember movie settings is on by default and associates video format, eye order and screen settings with up to 100 file fingerprints or hashed Plex profile and media IDs. Disable this feature or clear its saved settings in Movie options → Playback. Clearing history alone keeps these preferences.

## Watching together with SharePlay

Apple provides SharePlay and spatial seating. Participants receive a demo selection, Plex server and media IDs or a file fingerprint, plus playback timing, readiness, nominations and votes. Each person opens their own stream. Group messages exclude sign-ins, stream URLs, file paths and the video itself. The app uses session participant IDs and seating status to coordinate the group. The shared watchlist lasts for the session. Saving a shared bookmark sends a playback time to the group. Bookmarks stay in memory for that movie in the current session. Your bookmarks are removed when you leave.

During shared playback, the headsets exchange playback positions and player states about every five seconds to estimate synchronization and show buffering. For Plex titles, the viewer coordinating the start also receives each participant’s choice about automatically skipping intros. A shared automatic skip requires everyone to opt in. Local intro skipping and sharing that preference are separate settings, both off by default.

If you send a reaction or VR pointer, others receive the emoji or selected video coordinates, projection and timing. The pointer does not send gaze or head position. Sync environments lets participating viewers share built-in room, lighting and curtain choices. Your personal photos stay private. Leave SharePlay to stop participating.

## Diagnostics and feedback

Plex diagnostics contacts Plex and, when signed in, can check server connectivity and library access. An optional extended performance test measures app memory, thermal conditions and, when available, GPU timing for packed 3D video. Its summary stays in memory on your headset until cleared, replaced or the app quits. After the test you can review its totals and choose to save or share them. This export excludes movie titles, file locations and session identifiers. Playback reports and feedback can include app and visionOS versions, playback format, buffering, network and synchronization measurements, memory use and thermal state.

Review the text before choosing Save or Share. Your typed comments are included as written. Avoid names, passwords, links and server details. The chosen recipient or service controls its copy. Apple may provide separate crash reports and TestFlight feedback to the developer through its own services.

## Questions and changes

For privacy questions, contact the developer through TestFlight feedback or the App Support link on the App Store listing. For records held by Plex, Apple, a server owner or a file provider, contact that service or operator. The app includes a copy of this policy in Help & feedback → About & privacy. The date above identifies the latest revision of this copy.
