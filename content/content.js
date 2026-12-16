/* All the words in the app live here, separate from the code (js/app.js).
   Every phone number, price and settings step comes from an official page, listed in each task's sources.
   Facts checked: 16 December 2026. */
window.SITE = {
  appName: 'Safe Steps',
  storageKey: 'safesteps-parents-v1',
  checked: '16 December 2026',
  people: ['Mum', 'Dad'],

  questions: [
    { id: 'phone', q: 'Which phone do you have?', help: 'This helps us show you the right steps.',
      options: [{ v: 'iphone', label: 'iPhone' }, { v: 'other', label: 'Another kind of phone' }] },
    { id: 'email', q: 'Which email do you use most?', help: 'Look at your email address. The part after the @ sign tells you.',
      options: [
        { v: 'gmail', label: 'Gmail', hint: 'ends in @gmail.com' },
        { v: 'icloud', label: 'iCloud (Apple)', hint: 'ends in @icloud.com, @me.com or @mac.com' },
        { v: 'outlook', label: 'Outlook or Hotmail', hint: 'ends in @outlook.com, @hotmail.com or @live.com' },
        { v: 'other', label: 'Something else', hint: 'for example, from your internet company' },
        { v: 'notsure', label: 'I’m not sure' }] },
    { id: 'computer', q: 'Do you also use a computer?',
      options: [{ v: 'mac', label: 'Yes, a Mac' }, { v: 'windows', label: 'Yes, a Windows computer' }, { v: 'none', label: 'No, just my phone or tablet' }] },
    { id: 'banks', q: 'Which banks do you use?', help: 'Tap all that apply, then tap Next.', multi: true,
      options: [{ v: 'cba', label: 'CommBank' }, { v: 'stg', label: 'St.George' }, { v: 'otherbank', label: 'Another bank' }] },
    { id: 'bankhow', q: 'How do you usually bank?', help: 'Tap all that apply, then tap Next.', multi: true,
      options: [{ v: 'app', label: 'With the bank’s app on my phone' }, { v: 'web', label: 'On the bank’s website' }, { v: 'phone', label: 'By phoning the bank' }, { v: 'branch', label: 'In a branch' }] },
    { id: 'carrier', q: 'Which phone company do you use?',
      options: [{ v: 'optus', label: 'Optus' }, { v: 'othertelco', label: 'Another company' }, { v: 'notsure', label: 'I’m not sure' }] }
  ],

  text: {
    welcomeTitle: 'Welcome to Safe Steps',
    welcomeBody: 'This is a short, step-by-step guide to making your phone, email and banking safer.\n\nYou do it in small sessions of about 15 minutes, at your own pace. You stay in charge the whole time: nothing here can see your accounts, and it never asks for passwords or codes.\n\nThere are **7 changes** in total. You can stop after any of them.',
    installFirstBtn: 'Before we start: one quick step',
    startBtn: 'Let’s start',
    installTitle: 'First, put Safe Steps on your Home Screen',
    installWhy: 'iPhones sometimes clear what a website remembers. Putting Safe Steps on your Home Screen keeps your progress safe, and lets it work without the internet.\n\n**Do this now, before you start**, using Safari on your iPhone.',
    installSteps: [
      'Make sure this page is open in **Safari** (the blue compass app).',
      'Tap the button with **three dots (•••)**, then tap **Share**. If you see a **Share** button straight away (a square with an arrow pointing up), tap that.',
      'Scroll down the list and tap **Add to Home Screen**.',
      'Tap **Add**.',
      'Go to your Home Screen and open **Safe Steps** from its new icon. Carry on from there.'
    ],
    installAfter: 'From now on, always open Safe Steps from that icon.',
    installDifferent: 'If **Add to Home Screen** isn’t in the list, scroll to the very bottom, tap **Edit Actions**, then tap **Add to Home Screen**.\n\nIf you can’t find it at all, that’s fine. Tap the button below to carry on in Safari. Your progress will still be saved most of the time, and there’s a way to tick off finished steps quickly if it’s ever lost.\n\nOn a computer, you can bookmark this page instead.',
    installSkipBtn: 'I’ve done this, or I’ll carry on here',
    whoTitle: 'Who’s using Safe Steps?',
    whoBody: 'Each person’s progress is saved separately, on this device only.',
    whoNote: 'Sharing a device? That’s fine. Just choose your name each time.',
    iAm: 'I’m {name}',
    pickOne: 'Please choose at least one, then tap Next.',
    homeTitle: 'Hi {name}',
    homeBodyNew: 'Here’s the plan. Each part takes about 15 minutes. Start with the easy first win.',
    homeBodyReturning: 'Welcome back. Pick up where you left off, whenever suits you.',
    homeListTitle: 'Your 7 parts',
    allDone: '**You’ve done every step.** Well done. Come back any time to look things up, or tap “Something’s gone wrong” if you ever need it.',
    freePaidLink: 'Do I need to buy anything? (Free or paid?)',
    sheetLink: 'Print my emergency sheet',
    restoreLink: 'Lost your progress? Tick off steps you’ve done',
    settingsLink: 'Change my answers, or switch person',
    status: { todo: 'To do', done: 'Done', later: 'Later', skipped: 'Skipped' },
    optionalBadge: 'Fine to skip for now',
    paidLink: 'Is there a paid option? See “Free or paid?”',
    checkTitle: 'Check it worked',
    doneBtn: 'Yes, it worked',
    genericDifferent: 'Phones change a little after updates, so the words may not match exactly. Look for the closest match.\n\nIf you can’t see anything like it, don’t guess. Tap **I’m stuck** below.',
    readyTitle: 'Ready?',
    readyBody: 'This step changes how you sign in. Before you start, tap each line that’s true for you.',
    readyItems: [
      'My recovery phone number and email are correct (from the Email part)',
      'I can sign in with my current password right now',
      'I have 15 quiet minutes with no interruptions',
      'I’m still signed in on this phone, and I’ll stay signed in until the new password works'
    ],
    readyNote: 'Tap all four lines to carry on. If any aren’t true today, choose “Not today”. That’s a perfectly good choice.',
    readyAllSet: 'All set. You can carry on when you’re ready.',
    readyGo: 'I’m ready, carry on',
    readyNotYet: 'Not today, save it for later',
    stuckTitle: 'Let’s sort it out',
    stuckTry: 'Try this first',
    stuckRetry: 'Try again',
    stopTitle: 'Or stop safely here',
    stopReassure: 'Stopping is completely fine. Nothing breaks if you leave this step half-done. You can come back any time and it will be waiting.',
    callHelper: '**Call Jack** when it suits you, and talk it through together.',
    stopBtn: 'Stop here and save it for later',
    genericFix: 'Go back one screen and read the step again slowly. Small buttons are easy to miss. Try scrolling down a little.',
    genericStop: 'Close the Settings or website you have open. Your phone and accounts stay exactly as they were.',
    summaryDone: 'That part is done',
    summaryPart: 'Nice work so far',
    goodPlaceToStop: '**This is a good place to stop.** Take a break if you like. The next part will be here whenever you’re ready.',
    restoreTitle: 'Tick off steps you’ve already done',
    restoreBody: 'If your progress was lost, tap each step you’ve already finished. Tap again to untick it.',
    settingsTitle: 'Settings',
    settingsYouAre: 'You’re using Safe Steps as {name}.',
    switchPerson: 'Switch person',
    changeAnswers: 'Change my answers (phone, email, banks)',
    installAgain: 'How to put Safe Steps on my Home Screen',
    clearMine: 'Clear my progress',
    clearConfirm: 'Clear all progress for {name} on this device? This can’t be undone.',
    privacy: '**Your privacy:** Safe Steps only remembers your name choice, your button answers and which steps you’ve done. It keeps them on this device only. It never asks for passwords, codes or account details, and it has no ads or tracking.'
  },

  categories: [
    { id: 'start', title: 'An easy first win', minutes: 5,
      intro: 'One quick change that protects your phone from now on, with no effort later.',
      summary: 'Your phone will now keep itself up to date. Updates fix security problems, so this one change quietly protects you every day.' },
    { id: 'email', title: 'Email: make sure you can always get back in', minutes: 15,
      intro: 'Your email is the key to your other accounts, because that’s where “reset your password” messages go.\n\nIn this part you’ll check that your email knows your **current mobile number**. That way, if you ever forget your password, you can get back in. We do this **before** changing any passwords.',
      summary: 'Your email account now has up-to-date recovery details. If you ever forget your password or lose your phone, these are what get you back in.\n\nNext comes a new password for your email. Doing this check first makes that step safe.' },
    { id: 'passwords', title: 'Passwords: a new one for your email', minutes: 20,
      intro: 'Now that your email can always be recovered, you’ll give it a **new, strong password** that you don’t use anywhere else.\n\nFirst you’ll decide where to keep it: in your iPhone’s **Passwords** app, or in a **notebook kept safely at home**. Both are perfectly good choices.\n\nWe change **one account at a time**, and test the new password before moving on.',
      summary: 'Your email now has its own strong password, safely kept. That protects the account that can reset all the others.\n\n**Other passwords can wait.** When you’re ready, you can give your bank or myGov a new password the same careful way: one account per day, test it, and keep it in the same place.' },
    { id: 'phone', title: 'Your phone: a helper for emergencies', minutes: 15,
      intro: 'If you ever forget your Apple Account password, a **recovery contact** (someone you trust, like Jack) can help you get back in.\n\nThey **can’t see anything** in your account. They can only give you a code if you ask for one.',
      summary: 'You now have someone who can help you get back into your Apple Account if you’re ever locked out. They can’t see or change anything in it.' },
    { id: 'banking', title: 'Banking: know who’s really calling', minutes: 15,
      intro: 'Scammers often pretend to be your bank. They can even make your phone show the bank’s real name or number.\n\nIn this part you’ll save your bank’s **real** number so you can always call back on it, and learn what your bank will never ask.',
      summary: 'You have your bank’s real number saved, and you know the golden rule: **if “the bank” calls you, hang up and call back on the number you saved.**' },
    { id: 'scams', title: 'Spotting scams', minutes: 15,
      intro: 'Scams are getting cleverer. Some pretend to be a family member who needs money urgently. The good news: a few simple habits stop almost all of them.\n\nIn this part you’ll agree a **family code word** and learn three rules.',
      summary: 'You have a family code word and three rules: **hang up and call back**, **never search for support numbers**, and **never let anyone who contacted you control your device**.' },
    { id: 'recovery', title: 'Your recovery plan', minutes: 15,
      intro: 'Last part. You’ll make a simple paper plan, so that if anything goes wrong you know exactly who to call, even without your phone.',
      summary: 'You have a printed plan with the numbers you trust. **That’s all 7 changes done.** You’ve made your accounts much harder to break into. No one can promise complete protection, but you’ve done the things that matter most.' }

  ],

  tasks: [
    /* ---------- 1. Easy first win ---------- */
    { id: 'updates', cat: 'start', show: { phone: ['iphone'] }, minutes: 5,
      title: 'Let your iPhone update itself',
      device: 'iPhone',
      why: 'Updates fix security problems as soon as they’re found. Turning on automatic updates means your iPhone protects itself, usually overnight while it’s charging.',
      steps: [
        { do: 'Open **Settings**.', more: 'It’s the grey icon with cogs on your Home Screen.', see: 'A long list starting with your name at the top.' },
        { do: 'Tap **General**.', more: 'You may need to scroll down a little to find it.', see: 'A list that includes **About** and **Software Update** near the top.' },
        { do: 'Tap **Software Update**.', see: 'Your iPhone checks for updates, then shows which version you have. It may say an update is available. You don’t need to install it right now.' },
        { do: 'Tap **Automatic Updates**.', see: 'One or more switches about downloading and installing updates.', different: 'If you see the word **On** next to Automatic Updates already, tap it anyway to check the switches.' },
        { do: 'Turn **on** every switch on this screen.', more: 'A switch is on when it’s green.', see: 'All the switches are green.' }
      ],
      check: 'Tap **‹ Back** at the top left. Next to **Automatic Updates** it should now say **On**.',
      stuck: { fix: 'If you can’t find **Software Update**, go back to the first screen of Settings, scroll slowly, and tap **General** again. Software Update is near the top of that screen.',
        stop: 'Just close Settings by going back to your Home Screen. Nothing has changed unless you turned on a switch, and turning one on is safe.' },
      sources: [{ label: 'Apple: Update your iPhone', url: 'https://support.apple.com/en-au/118575' }] },

    { id: 'updates-other', cat: 'start', show: { phone: ['other'] }, minutes: 5,
      title: 'Check your phone updates itself',
      device: 'Your phone',
      why: 'Updates fix security problems as soon as they’re found. Most phones can install them automatically.',
      steps: [
        { do: 'Next time you speak to Jack, ask to be shown where your phone’s updates are.', more: 'The steps are different on every kind of phone, so we haven’t guessed them here.', see: 'Jack shows you a setting for automatic updates.' }
      ],
      check: 'Your phone has automatic updates turned on.',
      stuck: { fix: 'This one is meant to be done with help, so there’s nothing to get wrong.' },
      sources: [] },

    /* ---------- 2. Email ---------- */
    { id: 'email-find', cat: 'email', show: { email: ['notsure'] }, minutes: 5,
      title: 'Find out which email you use',
      device: 'Any device',
      why: 'Each email company keeps its recovery settings in a different place, so we need to know which one is yours.',
      steps: [
        { do: 'Think of the email address you give to people, or look at an email you’ve sent.', see: 'Your email address, something like name@something.com.' },
        { do: 'Look at the part **after the @ sign**.', more: '**@gmail.com** is Gmail.\n**@icloud.com**, **@me.com** or **@mac.com** is iCloud (Apple).\n**@outlook.com**, **@hotmail.com** or **@live.com** is Outlook.\nAnything else is “Something else”.' },
        { do: 'Tap **Home** at the top, then **Change my answers**, and choose your email.', see: 'The Email part now shows the right steps for you.' }
      ],
      check: 'You know which email company you use, and you’ve updated your answer.',
      stuck: { fix: 'It’s fine not to know. Ask Jack next time you talk. Jack can tell you in a minute.' },
      sources: [] },

    { id: 'email-gmail', cat: 'email', show: { email: ['gmail'] }, minutes: 10,
      title: 'Check your Gmail recovery phone and email',
      device: 'iPhone or computer',
      why: 'If you ever forget your password, Google sends a code to your **recovery phone** or **recovery email**. If these are old or missing, getting back in can be very hard.',
      before: 'You’ll use a website called **myaccount.google.com**. It’s Google’s own page. Type it in yourself rather than tapping links in emails.',
      steps: [
        { do: 'Open **Safari** (the blue compass app).', see: 'A web page, with an address bar at the top or bottom of the screen.' },
        { do: 'Tap the **address bar**, type **myaccount.google.com** and tap **Go**.', see: 'A Google Account page showing your name or picture.',
          different: 'If it asks you to **sign in**, enter your Gmail address and password.\n\nIf you don’t know your password, stop here and tap **I’m stuck**. Don’t try lots of guesses.' },
        { do: 'Tap **Security & sign-in**.', more: 'On a phone this may be in a row of tabs near the top. Swipe the row sideways if you can’t see it.', see: 'A section called **How you sign in to Google**.' },
        { do: 'Find **Recovery phone**. Check it’s your current mobile number.', more: 'If it’s right, go to the next step.\n\nIf it’s missing or wrong, tap it and follow the steps to fix it. Google may ask for your password and send a code to your phone.',
          see: 'Your current mobile number next to Recovery phone.', different: 'Google says a changed recovery phone can take **up to 7 days** to be fully trusted. That’s normal and nothing to worry about.' },
        { do: 'Find **Recovery email**. Check it’s an email address you can still open.', more: 'It must be a **different** address from your Gmail, one that you, or someone you trust, can open.\n\nIf it’s missing or wrong, tap it and follow the steps to fix it.', see: 'A second email address you recognise next to Recovery email.' }
      ],
      check: 'On the **Security & sign-in** page, **Recovery phone** shows your current mobile number and **Recovery email** shows another email address you can open.',
      stuck: { fix: 'If you can’t see **Security & sign-in**, scroll to the very top of the page and look for a row of words like Home, Personal info, Security & sign-in. Swipe that row sideways.\n\nIf Google asks for a password you don’t know, don’t guess. Stop here.',
        stop: 'Close Safari. Looking at these settings doesn’t change anything. Nothing changes unless you finish fixing a number.' },
      sources: [{ label: 'Google: Set up recovery options', url: 'https://support.google.com/accounts/answer/183723' },
        { label: 'Google: Avoid getting locked out', url: 'https://support.google.com/accounts/answer/7684753' }] },

    { id: 'email-icloud', cat: 'email', show: { email: ['icloud'], phone: ['iphone'] }, minutes: 10,
      title: 'Check your Apple Account trusted phone number',
      device: 'iPhone',
      why: 'Your iCloud email is part of your Apple Account. If you ever forget the password, Apple sends a code to your **trusted phone number**. If it’s old, getting back in is much harder.',
      steps: [
        { do: 'Open **Settings**.', see: 'Your name at the top of the list.' },
        { do: 'Tap **your name** at the top.', see: 'A screen with options including **Sign-In & Security**.' },
        { do: 'Tap **Sign-In & Security**.', see: 'Options including **Two-Factor Authentication**.' },
        { do: 'Tap **Two-Factor Authentication**.', see: 'A list of trusted devices and phone numbers.', different: 'If your iPhone asks for your passcode, enter the code you use to unlock your phone.' },
        { do: 'Check your **current mobile number** is in the list of trusted phone numbers.', more: 'If it is, you’re done with this step.\n\nIf it isn’t, tap **Add Trusted Phone Number** below the list and follow the steps.\n\nApple suggests adding a **second number** too, one that isn’t your iPhone (for example, your home phone or your partner’s mobile). That way you can still get a code if your iPhone is lost.',
          see: 'Your mobile number listed as a trusted phone number.' }
      ],
      check: 'Your current mobile number appears under trusted phone numbers on the **Two-Factor Authentication** screen.',
      stuck: { fix: 'If you can’t see your name at the top of Settings, scroll right to the top of the Settings screen.',
        stop: 'Go back to your Home Screen. Looking at this screen doesn’t change anything.' },
      sources: [{ label: 'Apple: Trusted phone numbers and devices', url: 'https://support.apple.com/en-au/122621' },
        { label: 'Apple: Two-factor authentication', url: 'https://support.apple.com/en-au/102660' }] },

    { id: 'email-outlook', cat: 'email', show: { email: ['outlook'] }, minutes: 10,
      title: 'Check your Outlook recovery details',
      device: 'iPhone or computer',
      why: 'If you forget your password, Microsoft sends a code to your recovery details. If these are old or missing, getting back in is very hard.',
      steps: [
        { do: 'Open **Safari** (the blue compass app).', see: 'A web page with an address bar.' },
        { do: 'Tap the **address bar**, type **account.microsoft.com/security** and tap **Go**.', see: 'A Microsoft page about security. It may ask you to sign in.', different: 'If it asks you to sign in, use your Outlook or Hotmail address and password. If you don’t know the password, stop and tap **I’m stuck**.' },
        { do: 'Tap **Manage how I sign in**.', see: 'A list of the ways Microsoft can check it’s you, such as an email address or phone number.' },
        { do: 'Check there’s at least one way listed that you can use: another email address you can open, or an app.', more: 'If there isn’t, tap **Add a new way to sign in or verify** and follow the steps.\n\nMicrosoft says adding a phone number may not be offered any more. An extra email address you can open works well.', see: 'At least one recovery method that you recognise.' }
      ],
      check: 'Under **Manage how I sign in**, at least one method is listed that you can use, such as another email address you can open.',
      stuck: { fix: 'If you can’t find **Manage how I sign in**, scroll down the security page slowly.', stop: 'Close Safari. Looking at these settings doesn’t change anything.' },
      sources: [{ label: 'Microsoft: Security info and verification codes', url: 'https://support.microsoft.com/en-us/accounts-billing/manage/microsoft-account-security-info-verification-codes' }] },

    { id: 'email-other', cat: 'email', show: { email: ['other'] }, minutes: 5,
      title: 'Check your email’s recovery details, with help',
      device: 'Any device',
      why: 'Every email company keeps these settings in a different place. Rather than guess, it’s best done with someone you trust.',
      steps: [
        { do: 'Write the name of your email company on a piece of paper.', more: 'It’s usually the part of your email address after the @ sign.' },
        { do: 'Ask Jack to help you check your email’s **recovery phone number** using the company’s own website.', more: '**Please don’t search online for your email company’s phone number.** Fake “support” numbers often appear at the top of search results.' }
      ],
      check: 'You and Jack have checked that your email has your current mobile number for recovery.',
      stuck: { fix: 'This one is meant to be done with help, so there’s nothing to get wrong.' },
      sources: [] },

    { id: 'apple-trusted', cat: 'email', show: { phone: ['iphone'], email: ['gmail', 'outlook', 'other', 'notsure'] }, minutes: 5,
      title: 'Check your iPhone’s Apple Account phone number',
      device: 'iPhone',
      why: 'Your iPhone has its own account, called your **Apple Account**. It protects your photos, contacts and saved passwords. Apple sends a code to your **trusted phone number** if you ever need to get back in.',
      steps: [
        { do: 'Open **Settings**.', see: 'Your name at the top of the list.' },
        { do: 'Tap **your name** at the top.', see: 'Options including **Sign-In & Security**.' },
        { do: 'Tap **Sign-In & Security**, then tap **Two-Factor Authentication**.', see: 'A list of trusted devices and phone numbers.', different: 'If your iPhone asks for your passcode, enter the code you use to unlock your phone.' },
        { do: 'Check your **current mobile number** is listed.', more: 'If it isn’t, tap **Add Trusted Phone Number** below the list and follow the steps.\n\nApple suggests adding a second number that isn’t your iPhone, such as your home phone or your partner’s mobile.', see: 'Your current mobile number in the list.' }
      ],
      check: 'Your current mobile number appears under trusted phone numbers.',
      stuck: { fix: 'If you can’t see your name, scroll right to the top of the Settings screen.', stop: 'Go back to your Home Screen. Looking at this screen doesn’t change anything.' },
      sources: [{ label: 'Apple: Trusted phone numbers and devices', url: 'https://support.apple.com/en-au/122621' }] },

    /* ---------- 3. Passwords ---------- */
    { id: 'pw-where', cat: 'passwords', minutes: 5,
      title: 'Decide where to keep your passwords',
      device: 'iPhone or paper',
      why: 'A strong password is hard to remember, and that’s fine. What matters is keeping it somewhere safe. Here are two good choices. Pick the one that suits you.',
      steps: [
        { do: '**Choice 1: your iPhone’s Passwords app.**', show: { phone: ['iphone'] },
          more: 'Your iPhone can remember passwords for you and fill them in. It keeps them locked behind your Face ID, fingerprint or passcode.\n\nTo look inside: open the **Passwords** app (on newer iPhones), unlock it, then tap **All**. You may see passwords that Safari has already saved for you.',
          see: 'A list of websites and apps with saved passwords.', different: 'If you can’t find the Passwords app, the notebook is a perfectly good choice.' },
        { do: '**Choice 2: a notebook kept safely at home.**',
          more: 'Writing passwords down is **perfectly fine**, as long as the notebook stays at home, away from your phone and computer, and isn’t carried in your bag.\n\nA thief who takes your phone won’t have your notebook. A scammer on the phone can’t read it.' },
        { do: 'Choose one. You can use both if you like.', more: 'There’s no wrong answer. Some people like to keep the most important passwords, such as email and bank, in a notebook as a backup, even if they use the Passwords app.' }
      ],
      check: 'You’ve decided where your new email password will go: the Passwords app, a notebook at home, or both.',
      stuck: { fix: 'If you can’t find a Passwords app, the notebook is a perfectly good choice on its own.' },
      paid: true,
      sources: [{ label: 'Apple: Find saved passwords on iPhone', url: 'https://support.apple.com/en-au/104955' },
        { label: 'Apple: Secure your passwords', url: 'https://support.apple.com/en-au/guide/personal-safety/ipsec74bc4cf/web' }] },

    { id: 'pw-make', cat: 'passwords', minutes: 5,
      title: 'Make up a strong new password',
      device: 'Paper or Passwords app',
      why: 'A **passphrase** of several random words is long, strong and easier to type than a jumble of symbols.',
      steps: [
        { do: 'Think of **four ordinary words that don’t go together**.', more: 'Pick words that have nothing to do with you. Avoid names, birthdays, pets, places or your football team. Don’t use a famous saying or song line.\n\nWe deliberately don’t give an example here, because examples get copied.' },
        { do: 'Put them together, with a capital letter and a number somewhere.', more: 'Some websites insist on a number or symbol. Adding one is easy, for example at the end.' },
        { do: 'Make sure it’s **not a password you’ve used before**, for any account.', more: 'If one website is broken into, criminals try the same password everywhere else. A password used only once stops that.' },
        { do: 'Write it down in your notebook now, or keep it ready to save in the Passwords app in the next step.' }
      ],
      check: 'You have a new passphrase of four unrelated words, which you haven’t used anywhere else, written down or ready to save.',
      stuck: { fix: 'Open a book at a random page and take the first word you see. Do that four times.' },
      sources: [{ label: 'Google: Change or reset your password (choose one you haven’t used before)', url: 'https://support.google.com/accounts/answer/41078' }] },

    { id: 'pw-gmail', cat: 'passwords', show: { email: ['gmail'] }, minutes: 10, ready: true,
      title: 'Give your Gmail a new password',
      device: 'iPhone or computer',
      why: 'Your email can reset your other passwords, so it deserves the strongest password you have. Do this one account only today.',
      before: 'When you change your password, Google signs you out everywhere **except the devices you use to confirm it’s you**. Your other devices will ask for the new password. That’s expected.',
      steps: [
        { do: 'Open **Safari**, tap the address bar, type **myaccount.google.com** and tap **Go**.', see: 'Your Google Account page.' },
        { do: 'Tap **Security & sign-in**.', see: 'The section **How you sign in to Google**.' },
        { do: 'Tap **Password**.', see: 'Google asks you to sign in again to check it’s you.', different: 'If it doesn’t ask, that’s fine. Go to the next step.' },
        { do: 'Type your **current** password and continue.', see: 'A page where you can enter a new password.' },
        { do: 'Type your **new** passphrase carefully, then tap **Change Password**.', more: 'If your iPhone offers to save the password, tap **Save** or **Update**. That puts it in your Passwords app.' },
        { do: 'If you use a notebook, check you’ve written the new password correctly. Cross out the old one.' }
      ],
      check: 'Test the new password: in Safari, go back to **myaccount.google.com**, tap **Security & sign-in**, then **Password**. When Google asks you to sign in, type your **new** password. If it lets you in, it works. Then tap Back without changing anything.\n\nYour Mail app or other devices may now ask for your password. Type the new one. That’s expected.',
      stuck: { fix: 'If Google says the new password isn’t allowed, it may be too short or used before. Add another word.\n\nIf you’re not sure the change worked, **don’t sign out anywhere**. Stop here.',
        stop: 'Stay signed in on this phone. If you changed the password, your new one is in your notebook or Passwords app. If you didn’t finish, your old password still works.' },
      sources: [{ label: 'Google: Change or reset your password', url: 'https://support.google.com/accounts/answer/41078' }] },

    { id: 'pw-icloud', cat: 'passwords', show: { email: ['icloud'], phone: ['iphone'] }, minutes: 10, ready: true,
      title: 'Give your Apple Account a new password',
      device: 'iPhone',
      why: 'Your iCloud email is part of your Apple Account, which also protects your photos and saved passwords. It deserves the strongest password you have.',
      before: 'Keep this one **in your notebook** as well as anywhere else. If you were ever locked out of your iPhone, you couldn’t open the Passwords app to look it up.',
      steps: [
        { do: 'Open **Settings** and tap **your name** at the top.', see: 'Options including **Sign-In & Security**.' },
        { do: 'Tap **Sign-In & Security**.', see: 'Options including **Change Password**.' },
        { do: 'Tap **Change Password**.', see: 'Your iPhone asks for your passcode.', different: 'Enter the code you use to unlock your iPhone.' },
        { do: 'Type your **new** passphrase carefully, twice, then tap **Change**.', see: 'A question about your other devices.' },
        { do: 'Choose **Keep All Devices Signed In**.', more: 'This keeps you signed in everywhere while you check the new password works.' },
        { do: 'Write the new password in your notebook. Cross out the old one.' }
      ],
      check: 'Test the new password: in Safari, go to **account.apple.com** and sign in with your Apple Account email and your **new** password. If it lets you in, it works. Signing in on the website doesn’t sign you out of your iPhone.',
      stuck: { fix: 'If it says the password isn’t allowed, it may be too short or used before. Add another word.',
        stop: 'Stay signed in on this iPhone. If you didn’t finish, your old password still works.' },
      sources: [{ label: 'Apple: Change your Apple Account password', url: 'https://support.apple.com/en-au/101567' }] },

    { id: 'pw-outlook', cat: 'passwords', show: { email: ['outlook'] }, minutes: 10, ready: true,
      title: 'Give your Outlook a new password',
      device: 'iPhone or computer',
      why: 'Your email can reset your other passwords, so it deserves the strongest password you have. Do this one account only today.',
      steps: [
        { do: 'Open **Safari**, tap the address bar, type **account.microsoft.com/security** and tap **Go**.', see: 'Microsoft’s security page.', different: 'If it asks you to sign in, use your current password.' },
        { do: 'Tap the **Change Password** link at the top of the page.', see: 'A page where you can enter a new password.', different: 'Microsoft may ask you to confirm it’s you first, for example with a code. Follow its steps.' },
        { do: 'Type your **new** passphrase carefully, then tap **Save**.', more: 'You may see a box offering to make you change your password every 72 days. You can leave it unticked.', different: 'If your iPhone offers to save the password, tap **Save** or **Update**.' },
        { do: 'If you use a notebook, write the new password down. Cross out the old one.' }
      ],
      check: 'Test it: next time Outlook or your Mail app asks for your password, type the **new** one. If you have a computer, you can also sign in at **outlook.com** there with the new password. Stay signed in on this phone until you’ve seen it work.',
      stuck: { fix: 'If Microsoft says the password isn’t allowed, add another word and try again.', stop: 'Stay signed in on this phone. If you didn’t finish, your old password still works.' },
      sources: [{ label: 'Microsoft: Change your account password', url: 'https://support.microsoft.com/en-us/account-billing/change-your-microsoft-account-password-fdde885b-86da-2965-69fd-4871309ef1f1' }] },

    { id: 'pw-other', cat: 'passwords', show: { email: ['other', 'notsure'] }, minutes: 5,
      title: 'Change your email password, with help',
      device: 'Any device',
      why: 'Every email company does this differently, so it’s safest with someone you trust beside you or on the phone.',
      steps: [
        { do: 'Ask Jack to help you change your email password on the company’s own website.', more: 'Bring your new passphrase from the last step. You type it in yourself. **Nobody else needs to know it.**' }
      ],
      check: 'Your email has a new password that you’ve tested by signing in with it.',
      stuck: { fix: 'This one is meant to be done with help, so there’s nothing to get wrong.' },
      sources: [{ label: 'Google: Change or reset your password', url: 'https://support.google.com/accounts/answer/41078' }] },

    /* ---------- 4. Phone ---------- */
    { id: 'recovery-contact', cat: 'phone', show: { phone: ['iphone'] }, minutes: 10,
      title: 'Add a recovery contact',
      device: 'iPhone',
      why: 'If you ever forget your Apple Account password, your recovery contact can get a code for you, so you can reset it. They get **no access** to your account. Apple doesn’t even know who they are.',
      before: '**Before you start:** your recovery contact needs an Apple device (iPhone, iPad or Mac), and you both need iMessage turned on. Choose someone you trust, like Jack. If Jack doesn’t have an Apple device, choose someone else you trust, or skip this for now.',
      steps: [
        { do: 'Open **Settings** and tap **your name** at the top.', see: 'Options including **Sign-In & Security**.' },
        { do: 'Tap **Sign-In & Security**.', see: 'Options including **Recovery Contacts**.' },
        { do: 'Tap **Recovery Contacts**.', see: 'A screen explaining recovery contacts.' },
        { do: 'Tap **Add Recovery Contact**, then follow the steps on screen.', see: 'Your iPhone suggests some contacts.', different: 'If the person you want isn’t suggested, tap **Choose Someone Else**.' },
        { do: 'Choose the person you trust.', more: 'If they’re in your Family Sharing group, they’re added straight away. Otherwise they need to accept the invitation in their Messages app.' },
        { do: 'Let them know to expect an invitation in Messages, and to accept it.' }
      ],
      check: 'After they accept, you’ll see a message that they’ve been added as your recovery contact. **Remember who you chose**, because Apple doesn’t know who your recovery contacts are.',
      stuck: { fix: 'If you can’t see **Recovery Contacts**, check your iPhone is up to date (the first part of Safe Steps). Apple says both of you need iMessage on.',
        stop: 'Go back to your Home Screen. Nothing changes until your contact accepts.' },
      sources: [{ label: 'Apple: Set up a recovery contact', url: 'https://support.apple.com/en-au/102641' }] },

    { id: 'stolen-device', cat: 'phone', show: { phone: ['iphone'] }, minutes: 5,
      optional: 'This adds extra protection if your iPhone is stolen. When you’re away from home, important changes (like a new Apple Account password) need your face or fingerprint, then **a one-hour wait**. That wait can be confusing if you’re travelling and need to change something quickly, so it’s completely fine to leave this until later.',
      title: 'Extra protection if your phone is stolen',
      device: 'iPhone',
      why: 'If a thief learns your passcode, this stops them changing your Apple Account straight away.',
      steps: [
        { do: 'Open **Settings** and tap **Face ID & Passcode**.', more: 'On some iPhones it’s called **Touch ID & Passcode**.', see: 'Your iPhone asks for your passcode.' },
        { do: 'Enter your passcode, then scroll down and tap **Stolen Device Protection**.', see: 'A switch for Stolen Device Protection.' },
        { do: 'Turn on **Stolen Device Protection**.', more: 'Leave the setting on **Away from Familiar Locations**. That way the extra checks only happen when you’re away from places like home.' }
      ],
      check: 'Back on the **Stolen Device Protection** screen, the switch is on (green).',
      stuck: { fix: 'If you can’t find it, update your iPhone first (the first part of Safe Steps), then look again.', stop: 'Leave it off. That’s fine.' },
      sources: [{ label: 'Apple: Use Stolen Device Protection on iPhone', url: 'https://support.apple.com/en-au/guide/iphone/iph17105538b/ios' }, { label: 'Apple: About Stolen Device Protection', url: 'https://support.apple.com/en-au/120340' }] },

    { id: 'phone-other-help', cat: 'phone', show: { phone: ['other'] }, minutes: 10,
      title: 'Ask for help setting up account recovery',
      device: 'Your phone',
      why: 'Most phones can have a trusted person or phone number to help you get back in if you’re locked out. The steps differ on every phone.',
      steps: [{ do: 'Ask Jack to help you check your phone account’s recovery phone number and recovery contact.' }],
      check: 'Your phone account has your current mobile number for recovery.',
      stuck: { fix: 'This one is meant to be done with help, so there’s nothing to get wrong.' },
      sources: [] },

    /* ---------- 5. Banking ---------- */
    { id: 'bank-number', cat: 'banking', minutes: 5,
      title: 'Save your bank’s real phone number',
      device: 'iPhone and paper',
      why: 'When someone says they’re from your bank, the safest thing is to hang up and **call back on a number you already trust**. Saving it now means you never have to look it up in a hurry.',
      steps: [
        { do: 'Find your bank’s number below. You can also check it against **the back of your bank card**.',
          more: { byAnswer: 'banks', cba: 'CommBank: [tel:13 2221] (scams and fraud).', stg: 'St.George: [tel:1300 301 217] for fraud or a payment you don’t recognise, and [tel:13 33 30] for general help.', otherbank: 'Use the number on the back of your bank card.', 'default': 'Use the number on the back of your bank card.' } },
        { do: 'Open the **Contacts** app.', show: { phone: ['iphone'] }, see: 'Your list of contacts.' },
        { do: 'Tap the **+** button to add a new contact.', show: { phone: ['iphone'] }, see: 'A blank contact card.' },
        { do: 'Type the bank’s name with the word **REAL**, for example “CommBank REAL”, add the phone number, then tap **Done**.', show: { phone: ['iphone'] }, more: 'If you use two banks, do this for each one.' },
        { do: 'Write the number on paper too, and keep it with your notebook.' }
      ],
      check: 'Search your Contacts for “REAL”. Your bank should appear with the right number.',
      stuck: { fix: 'If adding a contact is fiddly, writing the number on paper works just as well.' },
      sources: [{ label: 'CommBank: How to report a scam', url: 'https://www.commbank.com.au/support/security/how-to-report-a-scam.html' },
        { label: 'St.George: How to report', url: 'https://www.stgeorge.com.au/online-services/security-centre/how-to-report' },
        { label: 'St.George: Contact us', url: 'https://www.stgeorge.com.au/contact-us' },
        { label: 'Apple: Add contacts on iPhone', url: 'https://support.apple.com/en-au/guide/iphone/iph3e0ca2db/ios' }] },

    { id: 'bank-callercheck', cat: 'banking', show: { banks: ['cba'], bankhow: ['app'] }, minutes: 5,
      title: 'CommBank: ask callers to use CallerCheck',
      device: 'CommBank app',
      why: 'CommBank has a way to prove a call is really from them: **CallerCheck** sends a message to your CommBank app while you’re on the phone.',
      steps: [
        { do: 'If someone calls saying they’re from CommBank, say: **“Please verify this call with CallerCheck.”**', more: 'A real CommBank caller can do this. A scammer can’t.' },
        { do: 'A notification arrives in your **CommBank app**. Tap it and log in.', see: 'A message asking you to verify the call.' },
        { do: 'If it matches the call you’re on, follow the prompts and select **Yes, I want to continue**.' },
        { do: '**If you get a CallerCheck message but you’re not on a call with CommBank, choose No.**', more: 'CommBank says this locks your app and NetBank as a precaution and puts you in touch with its fraud team.' }
      ],
      check: 'You know the phrase: **“Please verify this call with CallerCheck.”** And if you’re ever unsure, hang up and call [tel:13 2221] yourself.',
      stuck: { fix: 'You don’t have to use CallerCheck. Hanging up and calling CommBank back on the number you saved always works.' },
      sources: [{ label: 'CommBank: CallerCheck', url: 'https://www.commbank.com.au/support/security/callercheck.html' }] },

    { id: 'bank-never', cat: 'banking', minutes: 5,
      title: 'What your bank will never ask',
      device: 'Good to know',
      why: 'Knowing these makes scam calls easy to spot. If a caller asks for any of them, it isn’t your bank.',
      steps: [
        { do: 'Your bank will **never** ask you to **move money to “keep it safe”**.', more: 'This is one of the most common scams. A “fraud team” says your account is under attack and asks you to transfer money to a “safe account”. It’s always a scam.' },
        { do: 'Your bank will **never** ask for your **password, PIN, or a code** sent to you by text message.' },
        { do: 'Your bank will **never** ask you to **download an app** or let them see or control your screen.' },
        { do: 'Your phone can **show the bank’s real name or number even when it’s a scammer**. Texts from scammers can even appear in the same thread as real bank messages.', more: 'So the number on the screen proves nothing. Hang up and call back on the number you saved.' },
        { do: 'If family ever help with your banking, they should **never need your password**.', more: 'Banks have proper ways to let someone help, where you stay in charge and can remove them at any time. For example, CommBank has **third-party access** and St.George has an **authorised third party**. Ask your bank in a branch if you’d ever like this. Never share your login instead.' }
      ],
      check: 'You can name three things your bank will never ask: to move money to keep it safe, for a password or code, or to control your device.',
      stuck: { fix: 'Just read it through. There’s nothing to set up here.' },
      sources: [{ label: 'Up: Bank impersonation scams', url: 'https://up.com.au/scams/bank-impersonation-scams/' },
        { label: 'CommBank: Third-party access', url: 'https://www.commbank.com.au/support/third-party-access.html' },
        { label: 'St.George: Getting help from someone you trust', url: 'https://www.stgeorge.com.au/help/support-during-tough-times/getting-help-from-someone-you-trust' }] },

    /* ---------- 6. Spotting scams ---------- */
    { id: 'code-word', cat: 'scams', minutes: 5,
      title: 'Agree a family code word',
      device: 'Talk in person or on the phone',
      why: 'Scammers sometimes pretend to be a family member in trouble, and can sound very convincing. A code word that only your family knows is a simple way to check a call is real.',
      steps: [
        { do: 'Next time you see or call Jack, **choose a word together**.', more: 'Pick something easy to remember but not easy to guess. Avoid pets’ names, street names, or anything on social media.' },
        { do: '**Don’t write the word in this app, in an email or in a text message.**', more: 'Keep it in your head. If you need a reminder, write it in your notebook at home.' },
        { do: 'Agree how you’ll use it: if anyone calls saying they’re family and asks for money or help urgently, **ask for the code word**.' },
        { do: 'If they can’t say it, or make an excuse, **hang up and call the family member back on the number you already have**.', more: 'A real family member won’t mind at all.' }
      ],
      check: 'You and Jack both know the code word, and you’ve agreed to ask for it if a “family” call ever feels wrong. Safe Steps never stores it.',
      stuck: { fix: 'If you can’t talk to Jack today, tap **Do this later**. This one is worth waiting for.' },
      sources: [{ label: 'Scamwatch: How scammers use technology and AI (further reading)', url: 'https://www.scamwatch.gov.au/stop-check-protect/help-to-spot-and-avoid-scams/how-scammers-use-technology-and-ai' }] },

    { id: 'golden-rules', cat: 'scams', minutes: 5,
      title: 'Three rules that stop most scams',
      device: 'Good to know',
      why: 'Almost every scam relies on one of three tricks. These rules beat all of them.',
      steps: [
        { do: '**Rule 1: Hang up, and call back on a number you know.**', more: 'Whoever calls, texts or emails, whether bank, government, phone company or police, you can always end the call and ring them yourself, on the number on your card, your bill or your saved contact.' },
        { do: '**Rule 2: Never search online for a support number.**', more: 'Scammers pay to put fake numbers at the top of search results. Use the number on your card, your bill, the official app, or this app.' },
        { do: '**Rule 3: Never let anyone who contacted you control your phone or computer.**', more: 'If someone asks you to install an app such as AnyDesk or TeamViewer, share your screen, or give them “remote control”, it’s a scam. Real support staff don’t cold-call.' },
        { do: 'And: **pop-ups saying your device is infected are fake.**', more: 'Don’t call the number. Close the page, or turn your phone or computer off and on again.' }
      ],
      check: 'You can say the three rules in your own words: hang up and call back; never search for support numbers; never let a caller control your device.',
      stuck: { fix: 'Just read them through. They’re also on your printed emergency sheet.' },
      sources: [{ label: 'Up: Device control scams', url: 'https://up.com.au/scams/device-control-scams/' }, { label: 'Zip: Security centre', url: 'https://zip.co/au/security' }] },

    { id: 'practise', cat: 'scams', minutes: 5,
      title: 'Practise: what would you do?',
      device: 'Good to know',
      why: 'A quick practice makes it easier to stay calm when it’s real.',
      steps: [
        { do: '**A text says:** “Your parcel can’t be delivered. Tap here to pay a $2 fee.” What do you do?', more: 'Think about it, then tap Next.' },
        { do: '**Answer:** don’t tap the link. Delete the text. If you’re expecting a parcel, check using the delivery company’s own app or website, which you type in yourself.' },
        { do: '**A caller says:** “This is your bank’s fraud team. Your account is being attacked. We need you to move your money to a safe account.” What do you do?' },
        { do: '**Answer:** hang up. It’s a scam, because banks never ask you to move money. Then call your bank on the number you saved, if you want to check.' },
        { do: '**A call sounds just like Jack:** “Mum/Dad, I’ve lost my phone and wallet, can you send money to this account?” What do you do?' },
        { do: '**Answer:** ask for the family code word. If they can’t say it, hang up and call Jack on the number you always use.' }
      ],
      check: 'You got through all three. Well done.',
      stuck: { fix: 'There are no wrong answers here. It’s just practice.' },
      sources: [{ label: 'Up: Bank impersonation scams', url: 'https://up.com.au/scams/bank-impersonation-scams/' }] },

    /* ---------- 7. Recovery plan ---------- */
    { id: 'print-sheet', cat: 'recovery', minutes: 5,
      title: 'Print your emergency sheet',
      device: 'iPhone or computer, and a printer',
      why: 'If your phone is lost or something goes wrong, a sheet of paper with the right numbers is the calmest thing to have.',
      steps: [
        { do: 'Open your emergency sheet: [Open my emergency sheet](emergency.html).', more: 'It shows the numbers for the banks you chose, in large print.' },
        { do: 'Tap **Print this page** at the top of the sheet.', show: { phone: ['iphone'] }, more: 'Your printer and iPhone need to be on the same Wi-Fi. Choose your printer where it says **No Printer Selected**, then tap **Print**.', different: 'No printer? Ask Jack to print it for you, or copy the numbers onto paper by hand. That works just as well.' },
        { do: 'Keep the sheet at home, with your password notebook if you have one. Somewhere you’ll remember, **not** with your phone.' }
      ],
      check: 'You have a printed (or handwritten) sheet with your bank’s number, IDCARE and Jack’s name on it, somewhere at home you’ll remember.',
      stuck: { fix: 'If printing doesn’t work, copy the numbers onto paper by hand. That works just as well.' },
      sources: [{ label: 'Apple: Use AirPrint to print from iPhone', url: 'https://support.apple.com/en-au/109349' }] },

    { id: 'lost-phone', cat: 'recovery', minutes: 5,
      title: 'If your phone is lost or stolen',
      device: 'Good to know',
      why: 'Knowing these steps ahead of time takes the panic out of it.',
      steps: [
        { do: 'Use **Find My** on another iPhone, iPad or Mac, or at **icloud.com/find** on a computer, to see where your phone is.', show: { phone: ['iphone'] }, more: 'From there you can make it play a sound, mark it as lost, or erase it if it’s gone for good.' },
        { do: '**Call your bank** on the number on your sheet, to lock your cards and banking app.', more: 'St.George cards can be locked for up to 15 days if you think you’ll find them. CommBank cards can be locked too.' },
        { do: '**Call your phone company** from another phone, to stop your SIM being used.', more: { byAnswer: 'carrier', optus: 'Optus: [tel:133 937].', 'default': 'Use the number on your phone bill.' } },
        { do: '**Call Jack** for help with the rest.' }
      ],
      check: 'You know the four steps: Find My, call your bank, call your phone company, call Jack. They’re also on your emergency sheet.',
      stuck: { fix: 'Just read it through. There’s nothing to set up here.' },
      sources: [{ label: 'Apple: If your iPhone is lost or stolen', url: 'https://support.apple.com/en-au/104978' },
        { label: 'St.George: Online card services', url: 'https://www.stgeorge.com.au/online-services/internet-banking/card-services' },
        { label: 'Optus: Cyberattack support', url: 'https://www.optus.com.au/support/cyberresponse' }] },

    { id: 'first-steps', cat: 'recovery', minutes: 5,
      title: 'Your first three steps if something goes wrong',
      device: 'Good to know',
      why: 'The “Something’s gone wrong” button at the top of every screen has the full plan. These are the three steps to remember.',
      steps: [
        { do: '**1. Stop.** Hang up the phone, close the website, or turn the device off and on.' },
        { do: '**2. Call your bank** on the number you saved, if money or banking might be involved.' },
        { do: '**3. Call Jack.** You don’t have to sort it out alone, and there’s no need to feel embarrassed. Scams fool careful people every day.' },
        { do: 'If ID details such as your licence or Medicare number were shared, **IDCARE** gives free, government-funded support: [tel:1800 595 160] (Monday to Friday, 7am to 7pm AEST).' }
      ],
      check: 'You know where the **Something’s gone wrong** button is (top right of every screen), and the three steps: stop, call your bank, call Jack.',
      stuck: { fix: 'Tap the **Something’s gone wrong** button now to see what it looks like. Then come back with the Home button.' },
      sources: [{ label: 'IDCARE: Contact', url: 'https://www.idcare.org/contact' }, { label: 'CommBank: How to report a scam (IDCARE described as free, government-funded)', url: 'https://www.commbank.com.au/support/security/how-to-report-a-scam.html' }] }

  ],

  emergency: {
    title: 'Something’s gone wrong',
    intro: '**Take a breath. You’re doing the right thing.** Most problems can be fixed, especially when you act early. Go through these steps in order. Stop whenever you need to.',
    sections: [
      { title: 'In the first 10 minutes', steps: [
        { text: '**If someone is on the phone, or controlling your screen: hang up now.** It’s not rude. Real banks and companies are fine with you calling back.' },
        { text: 'If a website or pop-up is telling you to call a number, **don’t call it**. Close it, or turn your phone or computer off and on again.' },
        { text: 'If you think money or banking is involved, **call your bank** using a number below, or the number on the back of your card. Say: “I think I may have been scammed.”' },
        { text: '**Don’t search online** for a support number. Use the numbers on this page, on your card, or in the official app.' }] },
      { title: 'In the first hour', steps: [
        { text: '**Call Jack** and explain what happened. You haven’t done anything silly. Scammers are professionals.' },
        { text: 'If you gave someone a password, change that password once you’re off the phone, starting with your email. Use the Passwords part of Safe Steps if you like.' },
        { text: 'If you installed an app because someone told you to, don’t open it again. Ask Jack to help you remove it.' },
        { text: 'If your phone suddenly says **No Service** or **SOS** and you didn’t expect it, call your phone company from another phone.' }] },
      { title: 'In the first day', steps: [
        { text: 'If personal details such as your licence or Medicare number were shared, call **IDCARE** (free, government-funded support) on the number below.' },
        { text: 'Write down what happened while you remember: times, names, numbers, what was said. Your bank may ask.' },
        { text: 'Report the scam at [scamwatch.gov.au](https://www.scamwatch.gov.au/). It helps warn others. You can do this later with Jack.' },
        { text: 'Be careful of anyone who contacts you offering to **get your money back** for a fee. That’s a common follow-up scam.' }] }
    ],
    numbersTitle: 'Numbers you can trust',
    numbers: [
      { who: 'CommBank', tel: '13 2221', note: 'Scams and fraud. You can also message CommBank in the CommBank app at any time.', show: { banks: ['cba'] } },
      { who: 'St.George: fraud or a payment you don’t recognise', tel: '1300 301 217', note: 'From overseas: +61 2 9155 7577', show: { banks: ['stg'] } },
      { who: 'St.George: general help', tel: '13 33 30', note: '8am to 8pm Monday to Friday, 9am to 6pm Saturday', show: { banks: ['stg'] } },
      { who: 'Another bank', tel: '', note: 'Use the number on the back of your card or in your bank’s app.', show: { banks: ['otherbank'] }, noTel: true },
      { who: 'Optus', tel: '133 937', note: 'Or use the My Optus app, which Optus says is the safest way to contact them.', show: { carrier: ['optus'] } },
      { who: 'IDCARE (identity and scam support)', tel: '1800 595 160', note: 'Free. Monday to Friday, 7am to 7pm (AEST).' },
      { who: 'Emergency: danger to life', tel: '000', note: 'Police, fire or ambulance' }
    ],
    after: 'Remember, **Call Jack** too. You don’t have to sort this out alone.'
  },

  sheet: {
    title: 'If something goes wrong',
    lead: '**Stay calm. Hang up. Call back on a number you trust.**',
    steps: [
      '**Hang up** on anyone pressuring you, even if they say they’re the bank or police.',
      '**Call your bank** on a number below or on the back of your card.',
      '**Call Jack.**',
      'If your ID details were shared, call **IDCARE**.'
    ],
    numbersTitle: 'Numbers you can trust',
    neverTitle: 'Never',
    never: [
      'Never let someone who contacted you **control your phone or computer**.',
      'Never **search online** for a support number.',
      'Never **move money** to “keep it safe”. Banks never ask this.',
      'Never share a **password or code** from a text message.'
    ],
    foot: 'Numbers checked {date} on each organisation’s official website. Keep this sheet at home, away from your phone.'
  },

  freePaid: {
    title: 'Free or paid?',
    intro: '**You don’t need to buy anything.** Every step in Safe Steps uses free tools that are already on your phone.\n\nIf you’re ever thinking of paying for something, **talk to Jack first**.\n\n**A warning:** if a phone call, pop-up or email tries to sell you security software or says your device is infected, it’s almost certainly a scam. Hang up or close it.',
    items: [
      { type: 'Password manager', verdict: 'Free is enough', verdictKey: 'free',
        free: 'Your iPhone’s built-in **Passwords** app, or a notebook kept at home.',
        paid: 'A paid password manager, for example Bitwarden Premium.',
        adds: 'Extras such as sharing passwords with family and security reports. Everyday saving and filling-in of passwords is already free.',
        price: 'Bitwarden Premium: US$19.80 a year (checked 16 December 2026). It’s charged in US dollars, plus tax, so the Australian amount changes with the exchange rate. [Bitwarden pricing](https://bitwarden.com/pricing/)',
        suits: 'People who use lots of different devices and want extra features. CHOICE says free password managers “perform quite well”. [CHOICE: password managers](https://www.choice.com.au/electronics-and-technology/internet/internet-privacy-and-safety/articles/password-managers)' },
      { type: 'Antivirus software', verdict: 'Skip it', verdictKey: 'skip',
        free: 'Your iPhone doesn’t need antivirus. Keeping it **up to date** (the first step in Safe Steps) is the protection that matters. Windows computers have **Windows Security** built in.',
        paid: 'A security suite, for example Norton 360 Standard.',
        adds: 'Extra features such as a VPN or online backup.',
        price: 'Norton 360 Standard: A$104.99 for the first year, for one device (checked 16 December 2026). It **renews automatically** unless you cancel, and we couldn’t confirm the renewal price. [Norton products](https://au.norton.com/products)',
        suits: 'Not needed for the steps in Safe Steps. **Remember:** a call or pop-up saying your device is infected and selling you protection is a scam.' },
      { type: 'Extra iCloud storage (for phone backups)', verdict: 'Worth considering', verdictKey: 'consider',
        free: 'iCloud gives you 5 GB free. That may be enough to back up your iPhone if you don’t have many photos or videos.',
        paid: 'iCloud+, which you buy from Apple inside your iPhone’s Settings.',
        adds: 'More space, so your whole iPhone, including photos, can be backed up. If your phone is lost, you can get everything back on a new one.',
        price: 'iCloud+ in Australia: A$1.49 a month for 50 GB, A$4.49 for 200 GB, A$14.99 for 2 TB (checked 16 December 2026). [Apple: iCloud+ plans and pricing](https://support.apple.com/en-au/108047)',
        suits: 'People whose iPhone says their iCloud storage is full, or who have lots of photos they’d hate to lose. Ask Jack to look at it with you before you buy.' }
    ],
    trialsTitle: 'Free trials and automatic renewal',
    trials: '**Many subscriptions start with a free trial, then charge you automatically** unless you cancel before it ends. Some also charge a lower price for the first year, then more after that.\n\nIf you ever sign up for something:\n\n- Write down the date the trial ends.\n- Check the price after the first year, not just the first-year price.\n- To cancel, use your App Store subscriptions, or the company’s own website, which you type in yourself. **Never** call a number from a search result or a pop-up.\n\nAnd again: you don’t need to buy anything to finish Safe Steps.'
  }
};
