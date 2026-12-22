# Watch Together Cinema privacy policy

Updated December 22, 2026

Watch Together Cinema is an independent video player for Apple Vision Pro. You can watch the included demos and open files without a Plex account. The developer does not operate a viewing history service, use advertising trackers or receive automatic playback reports from the app.

## Connecting to Plex

When you link Plex, the app contacts Plex over HTTPS to request a sign-in code, check authorization and discover your servers. Requests can include a random installation ID, the app name and version, device type, platform and your network address. A saved sign-in lets the app reconnect at launch. Plex Home profile selection requests your household roster and sends any required PIN to Plex. The app does not save the PIN.

The active Plex token is stored in this device’s Keychain. The app also remembers a local profile ID and your last server and library IDs to restore your selection. Switching profiles replaces the active sign-in. Use Sign out in the server menu to remove it. You can also revoke device access through Plex.

Your selected server receives authenticated requests for searches, library details, related movie suggestions, artwork and streams. Playback requests can include media and session IDs, quality, track choices and conversion settings. Server operators may log requests and see viewing activity. Plex and your server operator manage their own records.

## Plex watch progress

The app reads Continue Watching from Plex. When you play a Plex movie or episode, the app sends your server the title ID, session, duration, playback state and position by default. Plex can use these updates to let you resume on other devices and to update watched status. Files and SMB playback do not send progress to Plex.

Turn off Update Plex watch progress in library settings or Movie options → Playback to stop sending updates. The app remembers this choice across restarts for your current sign-in. Turning updates off, signing out or switching profiles cancels queued updates. These actions cannot withdraw information already received by the server. A new sign-in or profile starts with updates on. If you upgrade from a version that only saved the on setting, updates also start on.

## Files, subtitles and photos

Plex text requests separate subtitle files from your server and displays them on this headset. On a local connection it can also read portions of the original MKV around the playback position for embedded subtitles. Some tracks require a saved selection on the server. If you confirm Select in Plex, the app sends the media part and subtitle IDs to save that choice for this version of the title on your active Plex profile. It can affect playback on other devices using that profile. Turning subtitles off locally leaves the saved Plex selection in place.

The app reads videos, subtitle files and panoramas you choose. The SMB browser matches SRT, ASS, SSA and PGS subtitle names from the folder listing. It retrieves subtitle content only when you choose a file. A file provider may download content or record access. The app holds imported subtitles and personal panoramas in memory for the relevant movie or room. It does not add these files to the shared session or save copies in play history.

The Universal, Enhanced and Software playback engines process your selected Files or SMB movie on the headset using FFmpeg. Apple Native also uses it to convert some MKV soundtracks when you watch alone. The app supplies the movie bytes. FFmpeg has no network access in this build. Decoded pictures, sound and prepared segments stay in memory. Plex playback is handled separately.

To identify a movie from Files or SMB, the app calculates a fingerprint from the file size and samples of the video. This lets it recognize the same copy for playback settings, recovery and SharePlay without saving a path. A fingerprint can identify a matching copy.

## Network drives

Local Network access lets the app reach your Plex server and the SMB drives you specify. You can change this permission in visionOS Settings. An SMB server receives authentication requests, folder listings and requests to read your selected files. If you switch from the default list to thumbnails, the app also requests parts of visible movies from the drive to make preview images. It keeps these images in memory for that browser session. SMB 2 streams are unencrypted. Use a trusted network and a read-only account.

Save sign-in is off by default. For each connection you choose to save, the app keeps the server, share, optional subfolder, username, domain and password in this device’s Keychain. Choose Forget from that drive’s menu to remove it. Signing out of Plex leaves saved drives intact. An open movie keeps its connection in memory until closed. The app uses the selected folder and filter in memory to take you back while watching. These details stay on this device.

If you choose a default projection for untagged SMB videos, the app stores the preference locally under a hash of the server, domain, username and folder components. The hash excludes the password. You can reset this preference to Automatic from the folder menu. It is independent of Plex and saved sign-ins.

## History and recovery on this headset

By default, Play history keeps titles, Plex and Files links and small preview images in memory until you quit. Saved SMB positions have a separate setting. Previews use Plex artwork already loaded in the library or a frame available during playback. Opening the history list does not start streams. Choosing Resume or Show in folder can contact the original Plex server, drive or file provider.

In Movie options → History, expand the lock row and enable Keep titles after quitting to save up to 100 recent titles, including filenames, sources, dates, times, links and available preview images. These links can include Plex server and media IDs, a Files bookmark that can preserve access to the selected file, or a saved SMB shortcut ID with hashes of folder and file names. Saved titles, filenames, sources, dates and times are kept in the app’s preferences, which device backups can include. Links and previews are stored separately in protected files excluded from backup. SMB passwords are separate from history. Unsaved SMB connections can be matched in memory while connected.

Turning this off removes the saved title list, previews and links except those associated with saved SMB positions. Switching Plex profiles or signing out removes the previous profile’s local Plex entries. Other people using the headset may see Files and SMB history and previews.

Save SMB positions on this headset is on by default. Up to 100 fingerprints and resume positions are stored separately from titles in the app’s preferences, which device backups can include. For a saved drive, a position can also keep a link to the enclosing folder and movie even when title retention is off. The link contains a shortcut ID and hashes of the connection details, folder and file names. It contains no readable path or password. These links are stored in a protected file excluded from backup. Switch it off in the drive browser to stop saving and using positions and exclude SMB from recovery. Open Play history to remove individual entries, clear a source or clear all. Removing an SMB entry also clears its saved position and folder link. Removing local history leaves the original files and Plex account history unchanged.

Recover interrupted movies is on by default. One local snapshot holds a media ID or fingerprint, time, duration, viewing mode and a local profile ID for Plex. For a saved drive it can also include the shortcut ID and hashes of the connection details (excluding the password), folder names and filename. These let the app match names in folder listings without keeping the readable path in the snapshot. Choosing Find last movie or Resume contacts that saved drive. The app checks the file fingerprint before applying the interrupted position. Recovery expires after 24 hours. Choose Home or Open Plex on the offer, close or finish the movie, or turn off recovery in About & privacy to clear the snapshot.

Continue watching together is off by default. When enabled in Movie Night, the app keeps the last shared position and Plex media IDs or a file fingerprint on this headset. The record includes a local profile ID for Plex or an indication of whether the file came from SMB. It contains no viewer list, title or file path. You can review it in a new lobby. Checking a Plex offer requests the title from your server. Only choosing Propose sends the selection and position to the new group.

Turn off Continue watching together or choose Forget position to delete this record. Finishing the shared title or deleting the matching local history entry also removes it. Changing Plex profiles or signing out removes a Plex offer. Turning off SMB positions excludes SMB offers.

## Viewing preferences

Playback, volume, language, room and accessibility preferences stay in the app’s local settings until changed or cleared. Rename or delete named room setups in Favorites or Presets. Remember movie settings is on by default and associates video format, eye order and screen settings with up to 100 file fingerprints or hashed Plex profile and media IDs. If you choose Subtitles next time, the app also stores a language and whether the track is forced, or Off. This preference stays on your headset and is never sent to Plex or other viewers. Disable this feature or clear its saved settings in Movie options → Playback. Clearing history alone keeps these preferences.

When a virtual room opens or you recenter it, the app briefly reads the headset’s position to place the room around you. Face this way also uses the direction your headset faces. This placement lasts for the current visit and stays on your headset. The app does not record your movements or share your position.

## Watching together with SharePlay

Apple provides SharePlay and spatial seating. Participants receive a demo selection, Plex server and media IDs or a file fingerprint, plus playback timing, readiness, nominations and votes. Each person opens their own stream. Group messages exclude sign-ins, stream URLs, file paths and the video itself. The app uses session participant IDs and seating status to coordinate the group. The shared watchlist lasts for the session. Saving a shared bookmark sends a playback time to the group. Bookmarks stay in memory for that movie in the current session. Your bookmarks are removed when you leave.

During shared playback, the headsets exchange playback positions and player states about every five seconds to estimate synchronization and show buffering. For Plex titles, the viewer coordinating the start also receives each participant’s choice about automatically skipping intros. A shared automatic skip requires everyone to opt in. Local intro skipping and sharing that preference are separate settings, both off by default.

If you send a reaction or VR pointer, others receive the emoji or selected video coordinates, projection and timing. The pointer does not send gaze or head position. Sync environments lets participating viewers share built-in room and lighting choices and room effects such as the curtains. Your personal photos stay private. Leave SharePlay to stop participating.

## Diagnostics and feedback

Plex diagnostics contacts Plex and, when signed in, can check server connectivity and library access. An optional extended performance test measures app memory, thermal conditions and, when available, GPU timing for packed 3D video. Its summary stays in memory on your headset until cleared, replaced or the app quits. After the test you can review its totals and choose to save or share them. This export excludes movie titles, file locations and session identifiers. Playback reports and feedback can include app and visionOS versions, playback format, projection, stream resolution, video output status, buffering, network and synchronization measurements, memory use and thermal state. Track details can include language, track number and how subtitles are displayed. Reports omit track names and subtitle text.

Review the text before choosing Save or Share. Your typed comments are included as written. Avoid names, passwords, links and server details. The chosen recipient or service controls its copy. Apple may provide separate crash reports and TestFlight feedback to the developer through its own services.

## Questions and changes

For privacy questions, contact the developer through TestFlight feedback or the App Support link on the App Store listing. For records held by Plex, Apple, a server owner or a file provider, contact that service or operator. The app includes a copy of this policy in Help & feedback → About & privacy. The date above identifies the latest revision of this copy.
