# Ward's Desk Calendar

This app used to be called My Calendar. The web address, sync file and Google calendar keep the old name so everything stays connected.

> **Beta.** The main features work, but expect some bugs and changes. Save a backup file now and then (Settings > Backup), and check that important appointments also show up in Google Calendar. Your journal pages are not copied to Google, so the backup file matters most for those.

An appointment calendar with a journal and a perpetual calendar, in one web page.

- **Month, Day & Journal, Upcoming, Journal, Perpetual** views
- Type a date or time on its own line in the journal (like *Dr. Patel Friday 2:30pm* or *Take pills every day at 8am*) and it becomes a reminder
- Repeating appointments: daily, weekdays, weekly, every 2 weeks, monthly (date or "3rd Tuesday"), yearly; forever or until a date
- Up to 5 reminders per appointment: presets or custom times (minutes, hours, days or weeks before), as a notification or an email. Set your usual reminders in Settings.
- **Google Calendar sync**: connect it in Settings and every appointment, with its reminders, repeats, changes and deletes, is copied to its own "My Calendar" calendar in your Google account. The app can only touch that one calendar. Google then reminds you on your phone and PC even when this page is closed. Email reminders only come from Google.
- **Dark mode**: Settings > Look > Colors. Match my device, Light or Dark, chosen per device.
- **Updates**: Settings shows the version number and a *Check for update* link. The app also checks by itself and offers to update when a new version is out.
- Pop-up alerts while it is open, even in the background
- Works offline and can be installed on a PC or Android phone (Chrome: menu, then *Install app* / *Add to Home screen*)
- Data is saved in your browser. It leaves your device only if you connect Google Calendar or choose a sync folder. Settings > Backup saves everything to a file, which you can also open on another device.
- **Sync between devices** (v0.7): in Settings, choose the same Syncthing (or Drive/Dropbox/OneDrive) folder on each device. The app keeps a file called `my-calendar-sync.json` in it. Every change is written to that file, and changes from the other device are merged in item by item, deletes included. Needs Chrome or Edge (PC or Android).

Open it online at https://triqstr.github.io/My-Calendar/ or download `appointment-calendar.html` and open it in a browser.

## Project status

This app is in **beta**. I use it every day as a front end to Google Calendar, but nobody else has tried it yet.

A version number starting with 0 (like 0.8.12) means the app isn't finished, and things may still change between versions.

Goals before 1.0:

- Other people have tried it on their own devices, and the problems they found are fixed
- A month of daily use with no lost appointments or journal pages
- A clear warning if the browser runs out of space and can't save
- A promise that new versions will always open older backup and sync files

**To back up:** open Settings and click *Save backup file*. To restore, click *Open backup file…*, then choose to add it to what's there or replace everything.

**To report a bug:** open an issue at https://github.com/Triqstr/My-Calendar/issues. Say what you did, what happened, your device, and the version number shown in Settings. Issues are public, so leave out private appointments and don't attach your backup file.

## Support Ward's Desk Calendar

Ward's Desk Calendar is free. If it is useful to you, you can support it on [Ko-fi](https://ko-fi.com/futureflow). There is also a **♥ Donate** button at the top, beside the tabs.

## How this was made

I am not a programmer by background. The code was written with the help of an AI assistant (Claude, by Anthropic). I direct the design and test it. Bug reports and code reviews are welcome.
