// Remembers whether the dish sheet was opened by tapping a card on this page.
// If it was, closing the sheet goes "back" (so the phone's back button and the X behave the same).
// If someone opened a shared link like /?dish=3 directly, there's nothing to go back to,
// so closing just clears ?dish from the URL.
let openedFromList = false;

export const markOpenedFromList = () => {
  openedFromList = true;
};

export const consumeOpenedFromList = () => {
  const value = openedFromList;
  openedFromList = false;
  return value;
};
