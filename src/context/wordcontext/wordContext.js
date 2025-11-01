import React, { createContext, useState, useEffect } from "react";
import { LogBox } from "react-native";

import * as firebase from "firebase";

export const WordContext = createContext();

LogBox.ignoreLogs(["Setting a timer"]);

export const WordContextProvider = ({ children }) => {
  const [words, setWords] = useState([]);
  const [results, setResults] = useState([]);

  const initialLoadWords = () => {
    const fetchWords = firebase.database().ref("dicWords");
    fetchWords.once("value").then((snapshot) => {
      const data = snapshot.val();
      setWords(data);
    });
  };

  const clearResults = () => {
    setResults([]);
  };

  const searchRuWord = (term) => {
    const response = words.filter((word) => {
      return (
        word.russian
          .trim()
          .toLowerCase()
          .match(term) &&
        term[0] === word.russian[0] &&
        term[1] === word.russian[1]
      );
    });
    response.sort(function(a, b) {
      var x = a.russian.toLowerCase();
      var y = b.russian.toLowerCase();
      if (x < y) {
        return -1;
      }
      if (x > y) {
        return 1;
      }
      return 0;
    });
    setResults(response);
  };

  const searchMmWord = (term) => {
    const response = words.filter((word) => {
      return word.myanmar
        .trim()
        .toLowerCase()
        .match(term);
    });
    response.sort(function(a, b) {
      var x = a.myanmar.toLowerCase();
      var y = b.myanmar.toLowerCase();
      if (x < y) {
        return -1;
      }
      if (x > y) {
        return 1;
      }
      return 0;
    });
    setResults(response);
  };

  const requestWord = (term) => {
    const newReference = firebase
      .database()
      .ref("/requestedWords")
      .push();
    newReference
      .set({
        russian: term,
        id: newReference.key,
      })
      .then(() => console.log("Data updated."));
  };

  useEffect(() => {
    initialLoadWords();
  }, []);

  return (
    <WordContext.Provider
      value={{
        words,
        results,
        searchRuWord,
        searchMmWord,
        requestWord,
        clearResults,
      }}
    >
      {children}
    </WordContext.Provider>
  );
};
