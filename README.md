# Glint Arena

An arcade creature-battling game that runs in your web browser. Battle squads of wild Glints, mash the button to power up your team's attacks, time your guards, and throw Star Capsules to catch them.

All the creatures, names and art in this game are original.

## How to play

- **Speed roulette:** stop the marker in the green zone to attack first.
- **Team:** you always battle with exactly 3 Glints. In Team & Collection, tap a team Glint, then tap another Glint to swap it in.
- **More than one of a Glint:** every copy has its own level. Tap a Glint you have more than one of to see them all, choose which one battles, and level up any of them.
- **Mash:** every battle is 3 v 3. Aim at a wild Glint, then mash so your whole team hits harder.
- **Guard:** press when the red ring meets the green ring.
- **Catch:** you get one Star Capsule for each wild Glint. Stop the star wheel first: a purple star always catches the Glint, a black star makes it hard to escape (at least 85% catch chance), blue adds a little and red adds nothing. Red is the most common (40%), then black (30%), blue (20%) and purple (10%). Gold Capsules catch better, and **Skip catching** lets the rest go.
- **Levels and coins:** wild Glints are Lv 10, and bosses are Lv 20. Caught Glints usually start at Lv 1, with a 10% chance of Lv 2 and a 5% chance of Lv 3. A catch that's stronger than the copy you chose becomes the one that battles. Every battle earns coins (more for wins), which you spend in Team & Collection to level Glints up, up to Lv 10. Higher-star Glints cost more coins to level up.
- **Card Shop:** after you beat a wild squad, a little 3D shop appears and its card machine prints a card for every Glint you caught.
- **Try again:** after losing a battle, replay the same squad.
- **Free Box:** every battle adds one Free Box, and unopened ones are saved up. Each one opens for a free 2★–3★ card, with a rare 5★ (8%) and a super-rare 6★ boss card (2%).
- **Bosses:** win 5 battles to unlock a 6★ boss. You get one try, then a new boss is picked at random, with every boss equally likely.
- **Battle family:** challenge a family member to a live battle, your team against theirs (both of you need the game open). Requests show up on the home screen and the Wild squads screen. Each round starts with a first-strike race: whoever first stops the marker in the small green zone strikes first, and you can try again straight away if you miss. Then you take turns: aim and mash to attack, time the ring to guard. The winner gets 40 coins, and the other player gets 15.
- **Trade with family:** pick a player name (no password), then offer one of your Glints for one of theirs. If you have more than one, you choose which copy to give, and its level goes with it. If they have more than one of the Glint you want, you choose which of their copies (by level) you'd like. They can accept or say no thanks. Your Glint is set aside while you wait, and comes back if they say no or you cancel. You always keep at least 3 different Glints, so your team stays full.

Space or Enter works as the big button.

## Run it

Open `index.html` in a web browser, or run the small local server:

```bash
node server.js
```

Then go to http://localhost:8792.

Your progress is saved in the browser you play in.

## Trading setup

Trading uses a free [Firebase](https://firebase.google.com/) Firestore database (project `glint-arena`, on the no-cost Spark plan). It's already set up. These steps are only needed to move trading to a new Firebase project. No credit card is needed.

1. Go to the [Firebase console](https://console.firebase.google.com/) and create a project. Google Analytics isn't needed.
2. In the project, click the **Web** (`</>`) button to add a web app. Copy the `firebaseConfig` settings it shows.
3. Open **Build → Firestore Database**, click **Create database**, pick a location near you, and start in **production mode**.
4. In Firestore, open the **Rules** tab, replace everything with the contents of [`firestore.rules`](firestore.rules), and click **Publish**.
5. In `index.html`, find `const FIREBASE_CONFIG` and replace its settings with the ones from step 2. (Set it to `null` to switch trading off.)

The web settings are safe to put in the game: they only say which database to use. The rules decide what players can do.

There are no passwords, so anyone who has the game's link can trade. Share it only with family.
